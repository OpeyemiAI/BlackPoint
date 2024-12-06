import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import TradeController from '../controllers/trade.controller';
import { checkRestriction, isAdmin, isAuthenticated } from '../middlewares/auth';
import { checkSubscription } from '../middlewares/subscription';

class TradesRoutes {
  router: Router;
  tradeController: TradeController;
  path: string;

  constructor() {
    this.router = Router();
    this.tradeController = new TradeController();
    this.path = '/trades';
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Create trade
    this.router.post(
      `${this.path}/create`,
      isAuthenticated,
      checkSubscription,
      checkRestriction,
      useWrapper(this.tradeController.createTrade.bind(this.tradeController))
    );

    this.router.post(
      `/interactions`,
      useWrapper(this.tradeController.interactWithTrade.bind(this.tradeController))
    );

    // Get single trade by ID
    this.router.get(
      `${this.path}/:id`,
      useWrapper(this.tradeController.getTrade.bind(this.tradeController))
    );

    // Get trades with pagination, filter, and search
    this.router.get(
      this.path,
      useWrapper(this.tradeController.getTrades.bind(this.tradeController))
    );

    // Update trade
    this.router.put(
      `${this.path}/:id`,
      isAuthenticated,
      checkRestriction,
      // checkSubscription,
      useWrapper(this.tradeController.updateTrade.bind(this.tradeController))
    );

    // Delete trade
    //! DO we need this route?
    this.router.delete(
      `${this.path}/:id`,
      isAuthenticated,
      checkRestriction,
      useWrapper(this.tradeController.deleteTrade.bind(this.tradeController))
    );

    this.router.delete(
      `${this.path}/admin/:id`,
      isAuthenticated,
      isAdmin,
      useWrapper(this.tradeController.deleteTradeAdmin.bind(this.tradeController))
    );
  }
}

const tradesRoutes = new TradesRoutes();
export default tradesRoutes;
