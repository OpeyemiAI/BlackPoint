import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { UserModel } from '../models/users';
import { generateToken } from '../utils';
import { IUser } from '../interfaces';
import { NextFunction, Request, Response } from 'express';
import passport from 'passport';
import AuthService from './auth.service';

const domain = process.env.DOMAIN!;

class OAuthService {
  private authService: AuthService;

  constructor() {
    this.initGoogleStrategy();
    this.authService = new AuthService();
  }

  // Initialize Google OAuth Strategy
  initGoogleStrategy() {
    passport.use(
      new GoogleStrategy(
        {
          clientID: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
          callbackURL: process.env.GOOGLE_CALLBACK_URL!,
        },
        async (accessToken: string, refreshToken: string, profile: any, done: any) => {
          try {
            // Find the user by Google ID or email
            let user = await UserModel.findOne({ googleId: profile.id });

            if (!user) {
              user = await UserModel.findOne({ email: profile.emails[0].value });

              if (!user) {
                user = await UserModel.findOne({ email: profile.emails[0].value });

                // If the user does not exist, create a new one
                const payload = {
                  firstName: profile.name.givenName,
                  lastName: profile.name.familyName,
                  email: profile.emails[0].value,
                  profilePicture: profile.photos[0].value,
                  isGoogleUser: true,
                  password: '',
                  isVerified: true,
                };
                const { user: newUser } = await this.authService.createUser(payload);
                user = newUser;
              } else {
                // Update user's Google ID
                user.googleId = profile.id;
                user.isGoogleUser = true;
                await user.save();
              }
            }

            // Pass user to done callback
            done(null, user);
          } catch (err) {
            done(err, null);
          }
        }
      )
    );
  }

  // Google login URL (use this in your routes)
  getGoogleLoginURL(req: Request, res: Response, next: NextFunction) {
    passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
  }

  // Google callback handler (this will be called after Google redirects back)
  handleGoogleCallback(req: Request, res: Response, next: NextFunction) {
    passport.authenticate(
      'google',
      { session: false },
      (err: any, user: IUser | null) => {
        console.log(err);
        if (err || !user) {
          return res.status(400).json({ message: 'Authentication failed' });
        }

        // Generate JWT token for authenticated user
        const token = generateToken({ id: user.id, email: user.email });

        res.cookie(process.env.ACCESS_COOKIE_NAME!, token, {
          httpOnly: true,
          secure: true,
        });
        res.redirect(`${process.env.FRONTEND_URL}/dashboard`);
      }
    )(req, res, next);
  }

  // Serialize user
  serializeUser() {
    passport.serializeUser((user: any, done: any) => {
      done(null, user.id);
    });

    passport.deserializeUser(async (id: string, done: any) => {
      try {
        const user = await UserModel.findById(id);
        done(null, user);
      } catch (err) {
        done(err, null);
      }
    });
  }
}

export const oAuthService = new OAuthService();
