import { PAYMENT_STATUS, SUBSCRIPTION_TYPE } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import { PlanModel } from '../models/plans';
import { SubscriptionModel } from '../models/subscriptions';
import PaymentService from './payment.service';
import { Schema } from 'mongoose';
import UserService from './user.service';
import { PaymentModel } from '../models/payment';
import { createActivity } from '../utils';

export default class SubscriptionService {
  private paymentService: PaymentService;
  private userService: UserService;

  constructor() {
    this.paymentService = new PaymentService();
    this.userService = new UserService();
  }

  async createFreeTrialSubscription(userId: string, session: any) {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + 7); // 7 day free trial

    const trialSubscription = new SubscriptionModel({
      user: userId,
      type: SUBSCRIPTION_TYPE.TRIAL,
      startDate,
      endDate,
    });

    await trialSubscription.save({ session });
    return trialSubscription;
  }

  async updatePaymentViaWebhook({
    order_id: reference,
    payment_status,
  }: {
    order_id: string;
    payment_status: string;
  }) {
    console.log(reference);
    const Payment = await PaymentModel.findOne({ reference });

    let status = undefined;

    if (payment_status.toLowerCase() === 'finished') status = 'success';
    else if (
      payment_status.toLowerCase() === 'failed' ||
      payment_status.toLowerCase() === 'expired' ||
      payment_status.toLowerCase() === 'refunded'
    )
      status = 'failed';
    else status = 'pending';

    if (!Payment) throw new HttpError('Subscription not found', 404);
    Payment.status = status as PAYMENT_STATUS;

    Payment.save();

    this.verifySubscriptionPayment(reference);

    return 0;
  }

  async createPaidSubscription(userId: Schema.Types.ObjectId, paymentId: string) {
    // Check if the subscription has already been activated with the same details
    const existingSubscription = await SubscriptionModel.findOne({
      user: userId,
      payment: paymentId,
    });
    if (existingSubscription) {
      return existingSubscription;
    }

    const startDate = new Date();
    const endDate = new Date();
    // 1 month subscription
    endDate.setFullYear(startDate.getMonth() + 1);

    const paidSubscription = new SubscriptionModel({
      user: userId,
      type: SUBSCRIPTION_TYPE.PAID,
      startDate,
      endDate,
      payment: paymentId,
    });

    await paidSubscription.save();
    return paidSubscription;
  }

  async initializeSubscriptionPayment(
    userId: string,
    planId: string,
    email: string,
    callback_url: string
  ) {
    const plan = await PlanModel.findById(planId);
    if (!plan) {
      throw new HttpError('Plan not found', 404);
    }

    const paymentResponse = await this.paymentService.initializePayment(
      email,
      plan.amount,
      plan.id,
      callback_url
    );

    this.paymentService.createPaymentRecord(userId, plan.amount, paymentResponse.data.id);

    return paymentResponse;
  }

  async verifySubscriptionPayment(reference: string) {
    const payment = await this.paymentService.verifyAndUpdatePayment(reference);
    if (payment)
      if (payment.status === PAYMENT_STATUS.SUCCESS) {
        const subscription = await this.createPaidSubscription(
          payment.user,
          payment._id as string
        );

        const user = await this.userService.updateSubscription(
          payment.user as unknown as string,
          subscription._id as string
        );

        await createActivity({
          type: 'INFO',
          title: 'Successfull payment',
          description: `A subscription has been made successfully.`,
          userId: payment.user as unknown as string,
        });

        return user;
      }
    throw new HttpError('Payment verification failed', 400);
  }
}
