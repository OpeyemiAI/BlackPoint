import { Request, Response } from 'express';
import PaymentService from '../services/payment.service';
import BaseController from './base.controller';

export default class PaymentController extends BaseController {
  private paymentService: PaymentService;

  constructor() {
    super();
    this.paymentService = new PaymentService();
  }

  async getPayments(req: Request, res: Response) {
    const { page = 1, limit = undefined, startDate, endDate, range } = req.query;

    const payments = await this.paymentService.getPayments(
      startDate,
      endDate,
      range,
      Number(page),
      limit ? Number(limit) : undefined
    );
    this.success(res, 'Successfully retrieved reports', 200, payments);
  }

  // async initPayment(req: Request, res: Response) {
  //   try {
  //     const { amount, email } = req.body;
  //     const paymentResponse = await this.paymentService.initializePayment(
  //       email,
  //       amount,
  //       'http://localhost:5173/success'
  //     );

  //     this.success(
  //       res,
  //       paymentResponse.data.message,
  //       paymentResponse.status,
  //       paymentResponse.data.data
  //     );
  //   } catch (error: any) {
  //     this.error(res, error.message, 500);
  //   }
  // }
  // async webhook(req: Request, res: Response) {
  //   await this.paymentService.updatePaymentViaWebhook({
  //     order_id: req.body.invoice_id,
  //     payment_status: req.body.payment_status,
  //   });

  //   return res.status(200).json({ message: 'Webhook received' });
  // }

  async verifyPayment(req: Request, res: Response) {
    try {
      const { reference } = req.params;
      const paymentResponse = await this.paymentService.verifyPayment(reference);
      this.success(res, 'Payment verified successfully', paymentResponse);
    } catch (error: any) {
      this.error(res, error.message, 500);
    }
  }
}
