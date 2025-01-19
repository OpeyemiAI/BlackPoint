import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import { isAdmin, isAuthenticated } from '../middlewares/auth';
import CurrencyController from '../controllers/currency.controller';

class CurrencyRoutes {
  router: Router;
  currencyController: CurrencyController;
  path: string;

  constructor() {
    this.router = Router();
    this.currencyController = new CurrencyController();
    this.path = '/currency';
    this.router.use(isAuthenticated);
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Get currencies with pagination, filter, and search
    this.router.get(
      `${this.path}`,
      useWrapper(this.currencyController.getCurrencies.bind(this.currencyController))
    );

    // // Get single trade by ID
    // this.router.get(
    //   `${this.path}/trades/:id`,
    //   useWrapper(this.userController.getUserTrade.bind(this.userController))
    // );

    // // Get users with pagination, filter, and search
    // this.router.get(
    //   `${this.path}/users`,
    //   useWrapper(this.userController.getUsers.bind(this.userController))
    // );

    this.router.patch(
      `${this.path}/:id`,
      isAdmin,
      useWrapper(this.currencyController.updateCurrency.bind(this.currencyController))
    );

    // Create currency
    this.router.post(
      `${this.path}/`,
      isAdmin,
      useWrapper(this.currencyController.createCurrency.bind(this.currencyController))
    );

    // Delete currency
    this.router.delete(
      `${this.path}/:id`,
      isAdmin,
      useWrapper(this.currencyController.deleteCurrency.bind(this.currencyController))
    );
  }
}

const currencyRoutes = new CurrencyRoutes();
export default currencyRoutes;
