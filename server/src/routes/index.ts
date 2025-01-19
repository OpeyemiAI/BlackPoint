import { Router } from 'express';
import authRoutes from './auth.route';
import tradesRoutes from './trades.route';
import userRoutes from './user.route';
import subscriptionRoutes from './subscription.route';
import planRoutes from './plan.route';
import messageRoutes from './message.route';
import currencyRoutes from './currency.route';
import reportsRoutes from './reports.route';
import paymentRoutes from './payment.route';
import ratingRoutes from './rating.route';

export const routes: Router[] = [
  paymentRoutes.router,
  authRoutes.router,
  tradesRoutes.router,
  userRoutes.router,
  subscriptionRoutes.router,
  planRoutes.router,
  reportsRoutes.router,
  messageRoutes.router,
  currencyRoutes.router,
  ratingRoutes.router,
];
