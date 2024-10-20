import { Router } from 'express';
import authRoutes from './auth.route';
import tradesRoutes from './trades.route';
import userRoutes from './user.route';
import subscriptionRoutes from './subscription.route';

export const routes: Router[] = [
  authRoutes.router,
  tradesRoutes.router,
  userRoutes.router,
  subscriptionRoutes.router,
];
