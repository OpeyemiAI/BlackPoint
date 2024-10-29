import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import AuthController from '../controllers/auth.controller';
import { oAuthService } from '../services/oauth.service';
import { isAuthenticated } from '../middlewares/auth';

class AuthRoutes {
  router: Router;
  AuthController: AuthController;
  path: string;

  constructor() {
    this.router = Router();
    this.AuthController = new AuthController();
    this.path = '/auth';
    this.initializeRoutes();
  }

  initializeRoutes() {
    this.router.get(`${this.path}/google`, (req, res, next) => {
      oAuthService.getGoogleLoginURL(req, res, next);
    });

    this.router.get(`${this.path}/google/redirect`, (req, res, next) => {
      oAuthService.handleGoogleCallback(req, res, next);
    });

    this.router.post(
      `${this.path}/signup`,
      useWrapper(this.AuthController.register.bind(this.AuthController))
    );

    this.router.post(
      `${this.path}/login`,
      useWrapper(this.AuthController.login.bind(this.AuthController))
    );

    this.router.post(
      `${this.path}/verify-otp`,
      useWrapper(this.AuthController.verifyEmail.bind(this.AuthController))
    );

    this.router.post(
      `${this.path}/resend-verification`,
      useWrapper(this.AuthController.resendEmailOTP.bind(this.AuthController))
    );

    this.router.post(
      `${this.path}/forgot-password`,
      useWrapper(this.AuthController.forgotPassword.bind(this.AuthController))
    );

    this.router.post(
      `${this.path}/reset-password`,
      useWrapper(this.AuthController.resetPassword.bind(this.AuthController))
    );

    this.router.post(
      `${this.path}/refresh-token`,
      useWrapper(this.AuthController.refreshAccessToken.bind(this.AuthController))
    );

    this.router.get(
      `${this.path}/me`,
      isAuthenticated,
      useWrapper(this.AuthController.getUser.bind(this.AuthController))
    );

    this.router.post(
      `${this.path}/logout`,
      useWrapper(this.AuthController.logout.bind(this.AuthController))
    );
  }
}

const authRoutes = new AuthRoutes();
export default authRoutes;
