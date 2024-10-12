import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import TradeController from '../controllers/trade.controller';
import { isAuthenticated } from '../middlewares/auth';

class UserRoutes {
  router: Router;
  tradeController: TradeController;
  path: string;

  constructor() {
    this.router = Router();
    this.tradeController = new TradeController();
    this.path = '/user';
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Get user trades with pagination, filter, and search
    this.router.get(
      `${this.path}/trades`,
      useWrapper(this.tradeController.getTrades.bind(this.tradeController))
    );

    // Get single trade by ID
    this.router.get(
      `${this.path}/trades/:id`,
      useWrapper(this.tradeController.getTrade.bind(this.tradeController))
    );

    // Update trade
    this.router.put(
      `${this.path}/trades/:id`,
      isAuthenticated,
      useWrapper(this.tradeController.updateTrade.bind(this.tradeController))
    );

    // Delete trade
    this.router.delete(
      `${this.path}/trades/:id`,
      isAuthenticated,
      useWrapper(this.tradeController.deleteTrade.bind(this.tradeController))
    );
  }
}

const userRoutes = new UserRoutes();
export default userRoutes;
