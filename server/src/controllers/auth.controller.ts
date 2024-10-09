import { Request, Response } from 'express';
import AuthService from '../services/auth.service';
import BaseController from './base.controller';
import { loginSchema, signupSchema } from '../validation/auth.schema';

export default class AuthController extends BaseController {
  private authService: AuthService;

  constructor() {
    super();
    this.authService = new AuthService();
  }

  async getUser(req: Request, res: Response): Promise<any> {
    const user = await this.authService.getUserById((req as any).user.id);
    this.success(res, 'Successfully retrieved User', 200, user);
  }

  async register(req: Request, res: Response): Promise<any> {
    this.validate(signupSchema, req.body);

    const user = await this.authService.createUser(req.body);
    this.success(res, 'User created', 201, user);
    // try {
    // } catch (error: any) {
    //   this.error(res, error.message, 400);
    // }
  }

  async login(req: Request, res: Response): Promise<any> {
    this.validate(loginSchema, req.body);

    const user = await this.authService.login(req.body.email, req.body.password);
    this.success(res, 'Login successful', 200, user);
  }
}
