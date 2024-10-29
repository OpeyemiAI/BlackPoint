import { ObjectId, startSession } from 'mongoose';
import { IUser } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import { UserModel } from '../models/users';
import {
  comparePassword,
  generateOTP,
  generateToken,
  hashPassword,
  verifyToken,
} from '../utils';
import mailService from './mail.service';
import { OTPModel } from '../models/OTP';
import { SubscriptionModel } from '../models/subscriptions';

export default class AuthService {
  private async generateAndSendOTP(user: IUser): Promise<void> {
    const { email, firstName } = user;

    // Delete any existing OTP code for the user
    await OTPModel.deleteOne({ email });

    // Generate new code and send the mail
    const code = generateOTP();
    await OTPModel.create({
      email,
      code,
    });
    await mailService.sendVerificationCode(email, firstName, code);
  }

  async getUserById(userId: string): Promise<IUser | null> {
    const user = await UserModel.findById(userId).populate('subscription');
    if (user) return user;
    return null;
  }

  async getUserByEmail(email: string): Promise<IUser | null> {
    const user = await UserModel.findOne({ email }).populate('subscription');
    if (user) return user;
    return null;
  }

  async createUser(payload: any) {
    const userExists = await this.getUserByEmail(payload.email);
    if (userExists) throw new Error('User already exists');

    if (payload.password) {
      payload.password = await hashPassword(payload.password);
    }
    const session = await startSession();
    session.startTransaction();

    try {
      const currentDate = new Date();

      const user = await UserModel.create([payload], { session });

      const freeTrialSubscription = await SubscriptionModel.create(
        [
          {
            type: 'free-trial',
            active: true,
            startedAt: currentDate.toISOString(),
            endsAt: new Date(
              currentDate.setMonth(currentDate.getMonth() + 1)
            ).toISOString(),
          },
        ],
        { session }
      );

      user[0].subscription = freeTrialSubscription[0]._id as ObjectId;

      if (!user[0].isVerified) {
        await this.generateAndSendOTP(user[0]);
      }

      await user[0].save({ session });
      await session.commitTransaction();
      session.endSession();
      const token = generateToken({ id: user[0].id, email: user[0].email });

      return { token, user: user[0].toJSON() };
    } catch (error) {
      await session.abortTransaction();
      session.endSession();
      console.log(error);
      throw new HttpError('Failed to create user', 500);
    }
  }

  async login(email: string, password: string) {
    const user = await this.getUserByEmail(email);
    if (!user) throw new HttpError('Invalid email or password', 404);

    if (user.isGoogleUser) {
      throw new HttpError('Sign in with Google', 400);
    }

    // if (!user.isVerified) {
    //   throw new HttpError('Email not verified', 400)
    // }

    const isValidPassword = await comparePassword(password, user.password!);
    if (!isValidPassword) throw new HttpError('Invalid email or password', 401);

    // Generate token
    const token = generateToken({ id: user.id, email: user.email });

    return { token, user: user.toJSON() };
  }

  async changePassword(userId: string, oldPassword: string, newPassword: string) {
    const user = await this.getUserById(userId);
    if (!user) throw new HttpError('Account not found', 404);

    if (user.isGoogleUser) {
      throw new HttpError('Password change not allowed for Google users', 400);
    }
    const isValidPassword = await comparePassword(oldPassword, user.password!);
    if (!isValidPassword) throw new HttpError('Invalid old password', 401);

    const hashedPassword = await hashPassword(newPassword);
    await user.updateOne({ password: hashedPassword });
    return user;
  }

  async forgotPassword(email: string) {
    const user = await this.getUserByEmail(email);
    if (!user) throw new HttpError('User not found', 404);

    // Check if the user is an Oauth User
    if (!user.password || user.isGoogleUser) {
      throw new HttpError('Login with Google', 400);
    }

    const code = generateOTP();
    const token = generateToken({ id: user.id, code }, '5m');
    const resetLink = `${process.env.FRONTEND_URL}/change-password?token=${token}`;

    // SEND PASSWORD RESET LINK TO USER MAIL
    await mailService.sendResetPasswordMail(user.email, user.firstName, resetLink);
    return token;
  }

  async resetPassword(token: string, newPassword: string) {
    const payload = verifyToken(token);
    const user = await this.getUserById(payload.id);

    if (!user) throw new HttpError('User not found', 404);

    const hashedPassword = await hashPassword(newPassword);
    await user.updateOne({ password: hashedPassword });
  }

  async resendVerificationCode(email: string) {
    // Fetch user by email
    const user = await this.getUserByEmail(email);
    if (!user) throw new HttpError('Account not found', 404);

    // Check if the user is already verified
    if (!user.isVerified) {
      // Generate a new verification token, link and send to user's email address
      await this.generateAndSendOTP(user);
    }
    return user.isVerified;
  }

  async verifyEmailOTP(email: string, otp: string) {
    // Assuming user is fetched based on the token
    const savedOTP = await OTPModel.findOne({ email });

    if (!savedOTP || savedOTP.code !== otp) {
      throw new HttpError('Invalid or expired OTP');
    }

    const user = await UserModel.findOneAndUpdate(
      { email },
      { isVerified: true },
      { new: true }
    );
    await OTPModel.deleteOne({ email });

    return user;
  }
}
