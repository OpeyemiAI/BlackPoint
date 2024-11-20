import { Request, Response } from 'express';
import BaseController from './base.controller';
import SubscriptionService from '../services/subscription.service';
import { subscribeSchema } from '../validation/subscription';
import config from '../config';

export default class SubscriptionController extends BaseController {
  private subscriptionService: SubscriptionService;

  constructor() {
    super();
    this.subscriptionService = new SubscriptionService();
  }

  async subscribe(req: Request, res: Response) {
    try {
      this.validate(subscribeSchema, req.body);
      const { id: userId, email } = (req as any).user;
      const { planId } = req.body;
      console.log({ planId, userId, email });
      const subscriptionResponse =
        await this.subscriptionService.initializeSubscriptionPayment(
          userId,
          planId,
          email,
          `${config.frontendUrl}/home`
          // 'http://localhost:5173/home'
        );

      this.success(res, subscriptionResponse.data.message, subscriptionResponse.status, {
        id: subscriptionResponse.data.id,
        order_id: subscriptionResponse.data.order_id,
        invoice_url: subscriptionResponse.data.invoice_url,
      });
    } catch (error: any) {
      console.log({ error });
      this.error(res, error.message, 500);
    }
  }

  async webhook(req: Request, res: Response) {
    await this.subscriptionService.updatePaymentViaWebhook({
      order_id: req.body.invoice_id,
      payment_status: req.body.payment_status,
    });

    return res.status(200).json({ message: 'Webhook received' });
  }

  async verifySubscription(req: Request, res: Response) {
    try {
      console.log(req.body);
      const { reference } = req.params;
      const subscriptionResponse =
        await this.subscriptionService.verifySubscriptionPayment(reference);
      this.success(res, 'Subscription verified successfully', 200, subscriptionResponse);
    } catch (error: any) {
      this.error(res, error.message, 500);
    }
  }
}
