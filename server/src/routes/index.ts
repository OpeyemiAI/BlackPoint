import { Router } from 'express';
import authRoutes from './auth.route';
import tradesRoutes from './trades.route';
import userRoutes from './user.route';
import subscriptionRoutes from './subscription.route';
import planRoutes from './plan.route';
import messageRoutes from './message.route';
import paymentRoutes from './payment.route';
import currencyRoutes from './currency.route';


export const routes: Router[] = [
  authRoutes.router,
  tradesRoutes.router,
  userRoutes.router,
  subscriptionRoutes.router,
  planRoutes.router,
  messageRoutes.router
  paymentRoutes.router,
  currencyRoutes.router,
];
