import { Request, Response } from 'express';
import AuthService from '../services/auth.service';
import BaseController from './base.controller';
import {
  emailSchema, loginSchema,
  otpSchema,
  signupSchema
} from '../validation/auth.schema';

const accessCookie = process.env.ACCESS_COOKIE_NAME!;
const resetCookie = process.env.PASSWORD_COOKIE_NAME!;
const domain = process.env.DOMAIN!;

export default class AuthController extends BaseController {
  private authService: AuthService;

  constructor() {
    super();
    this.authService = new AuthService();
  }

  async getUser(req: Request, res: Response): Promise<any> {
    const user = await this.authService.getUserById((req as any).user.id);
    if (user) {
      this.success(res, 'Successfully retrieved User', 200, user);
    } else {
      this.error(res, 'User not found', 404);
    }
  }

  async register(req: Request, res: Response): Promise<any> {
    this.validate(signupSchema, req.body);

    const { user, token, refreshToken } = await this.authService.createUser(req.body);
    if (user) {
      res.cookie(accessCookie, token, { httpOnly: true, secure: true });
      return this.success(res, 'User created', 201, { token, refreshToken, user });
    }
  }

  async login(req: Request, res: Response): Promise<any> {
    this.validate(loginSchema, req.body);

    const { user, token, refreshToken } = await this.authService.login(
      req.body.email,
      req.body.password
    );
    if (user) {
      res.cookie(accessCookie, token, { httpOnly: true, secure: true });
      return this.success(res, 'Login successful', 200, { token, refreshToken, user });
    }
  }

  async refreshAccessToken(req: Request, res: Response): Promise<any> {
    let refreshToken = req.cookies.refreshToken || req.body.refreshToken;
    console.log({ refreshToken, body: req.body });

    if (!refreshToken) return this.error(res, 'Refresh token required', 401);

    try {

      const token = await this.authService.refreshAccessToken(refreshToken)
      res.cookie(accessCookie, token, { httpOnly: true, secure: true });
      return this.success(res, 'Access token refreshed', 200, { token });
    } catch (error) {
      return this.error(res, 'Invalid or expired refresh token', 403);
    }
  }

  async forgotPassword(req: Request, res: Response): Promise<any> {
    this.validate(emailSchema, req.body);
    const token = await this.authService.forgotPassword(req.body.email);
    if (token) {
      res.cookie(resetCookie, token, { httpOnly: true, secure: true });
      this.success(res, 'Password reset link sent', 200);
    }
  }

  async resetPassword(req: Request, res: Response): Promise<any> {
    const { token, password } = req.body;
    await this.authService.resetPassword(token, password);
    this.success(res, 'Password reset successfully', 200);
  }

  async verifyEmail(req: Request, res: Response): Promise<any> {
    this.validate(otpSchema, req.body)

    const { email, otp } = req.body;
    const user = await this.authService.verifyEmailOTP(email, otp);
    this.success(res, 'OTP verified successfully', 200, user);
  }

  async resendEmailOTP(req: Request, res: Response): Promise<any> {
    this.validate(emailSchema, req.body)

    const isVerified = await this.authService.resendVerificationCode(req.body.email);
    if (isVerified) {
      return this.success(res, 'OTP verified successfully', 200);
    } else {
      return this.success(res, 'OTP resent successfully', 200);
    }

  }

  async logout(req: Request, res: Response): Promise<any> {
    res.clearCookie(accessCookie);
    res.clearCookie(resetCookie);
    this.success(res, 'Logged out successfully', 200);
  }
}
