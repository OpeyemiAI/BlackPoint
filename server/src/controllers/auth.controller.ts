import { Request, Response } from 'express';
import AuthService from '../services/auth.service';
import BaseController from './base.controller';
import {
  changePasswordSchema,
  forgotPasswordSchema,
  loginSchema,
  signupSchema,
} from '../validation/auth.schema';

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

    const user = await this.authService.createUser(req.body);
    this.success(res, 'User created', 201, user);
  }

  async login(req: Request, res: Response): Promise<any> {
    this.validate(loginSchema, req.body);

    const { user, token } = await this.authService.login(
      req.body.email,
      req.body.password
    );
    if (user) {
      res.cookie('__bpacetkn', token, { httpOnly: true });
      console.log('The response cookie is ', res.cookie);
      return this.success(res, 'Login successful', 200, user);
    }
  }

  async forgotPassword(req: Request, res: Response): Promise<any> {
    this.validate(forgotPasswordSchema, req.body);
    const token = await this.authService.forgotPassword(req.body);
    if (token) {
      res.cookie('__bpfgpwtkn', token, { httpOnly: true });
      this.success(res, 'Password reset link sent', 200);
    }
  }

  async resetPassword(req: Request, res: Response): Promise<any> {
    const { token, password } = req.body;
    await this.authService.resetPassword(token, password);
    this.success(res, 'Password reset successfully', 200);
  }

  async verifyEmail(req: Request, res: Response): Promise<any> {
    const { token, otp } = req.body;
    const user = await this.authService.verifyEmailToken(token, otp);
    this.success(res, 'OTP verified successfully', 200, user);
  }

  async changePassword(req: Request, res: Response): Promise<any> {
    this.validate(changePasswordSchema, req.body); // Validate password input
    const { oldPassword, newPassword } = req.body;
    const userId = (req as any).user.id; // Get user ID from request (e.g., JWT)
    await this.authService.changePassword(userId, oldPassword, newPassword);
    this.success(res, 'Password changed successfully', 200);
  }

  async logout(req: Request, res: Response): Promise<any> {
    res.clearCookie('__bpacetkn');
    this.success(res, 'Logged out successfully', 200);
  }
}
