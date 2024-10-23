import { Router } from 'express';
import authRoutes from './auth.route';
import tradesRoutes from './trades.route';
import userRoutes from './user.route';
import paymentRoutes from './payment.route';
import currencyRoutes from './currency.route';

export const routes: Router[] = [
  authRoutes.router,
  tradesRoutes.router,
  userRoutes.router,
  paymentRoutes.router,
  currencyRoutes.router,
];
