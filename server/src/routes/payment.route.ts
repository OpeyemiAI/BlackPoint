// import { Router } from 'express';
// import useWrapper from '../utils/wrapper';
// import PaymentController from '../controllers/subscription.controller';
// import { isAuthenticated } from '../middlewares/auth';

// class PaymentRoutes {
//   router: Router;
//   paymentController: PaymentController;
//   path: string;

//   constructor() {
//     this.router = Router();
//     this.paymentController = new PaymentController();
//     this.path = '/payment';
//     this.initializeRoutes();
//   }

//   initializeRoutes() {
//     // Initialize payment
//     this.router.post(
//       `${this.path}/initialize`,
//       isAuthenticated,
//       useWrapper(this.paymentController.initPayment.bind(this.paymentController))
//     );

//     // Verify payment
//     this.router.get(
//       `${this.path}/verify/:reference`,
//       useWrapper(this.paymentController.verifyPayment.bind(this.paymentController))
//     );

//     this.router.get(
//       `${this.path}/`,
//       isAuthenticated,
//       useWrapper(this.paymentController.getPayments.bind(this.paymentController))
//     );
//   }
// }

// const paymentRoutes = new PaymentRoutes();
// export default paymentRoutes;
