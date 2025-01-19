import axios from 'axios';
import { PaymentModel } from '../models/payment';
import { PAYMENT_STATUS } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import config from '../config';
import { SubscriptionModel } from '../models/subscriptions';
import SubscriptionService from './subscription.service';

export default class PaymentService {
  private nowPaymentBaseURL: string;
  private currency: string;
  private ipn_callback_url: string;
  private frontend_base_url: string;
  private nowPaymentApiSecret: string;

  constructor() {
    // this.nowPaymentBaseURL = 'https://api.nowpayments.io';
    this.nowPaymentBaseURL = config.nowPaymentBaseURL;
    this.currency = 'usd';
    this.frontend_base_url = config.frontendUrl;
    // this.ipn_callback_url = 'http://localhost:5000/api/payments/verify';
    this.ipn_callback_url = config.nowPaymentIpnCallbackURL;
    this.nowPaymentApiSecret = config.nowPaymentApiSecret;
  }

  async getPayments(
    startDate: any,
    endDate: any,
    range: any,
    page: number = 1,
    limit?: number
  ) {
    let filter: any = {};
    // Date Filters
    const now = new Date();
    if (range === 'today') {
      // Filter for today's date
      filter.transactionDate = {
        $gte: new Date(now.setHours(0, 0, 0, 0)), // Start of today
        $lt: new Date(now.setHours(23, 59, 59, 999)), // End of today
      };
    } else if (range === 'last7days') {
      // Filter for the last 7 days
      filter.transactionDate = {
        $gte: new Date(now.setDate(now.getDate() - 7)),
        $lt: new Date(), // Current date/time
      };
    } else if (startDate && endDate) {
      // Custom date range
      filter.transactionDate = {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string),
      };
    }

    const query = PaymentModel.find(filter);

    const paymentsQuery = query
      .populate('user')
      .skip((page - 1) * (limit || 0))
      .sort({ transactionDate: -1 }) // Sort by most recent
      .populate('user', '_id firstName lastName');

    if (limit && limit > 0) {
      paymentsQuery.limit(limit);
    }

    const payments = await paymentsQuery.exec();

    const count = await PaymentModel.countDocuments(filter);

    return {
      payments,
      total: count,
      page,
      pages: limit ? Math.ceil(count / limit) : 1,
    };
  }

  async initializePayment(
    email: string,
    amount: number,
    plan_id: string,
    callback_url: string
  ) {
    try {
      const response = await axios.post(
        `${this.nowPaymentBaseURL}/v1/invoice`,
        {
          cancel_url: `${this.frontend_base_url}/subscription`,
          price_amount: amount,
          price_currency: this.currency,
          pay_currency: 'usdtbsc',
          order_id: plan_id,
          customer_email: email,
          ipn_callback_url: this.ipn_callback_url,
          success_url: callback_url,
        },
        {
          headers: {
            [`x-api-key`]: this.nowPaymentApiSecret,
          },
        }
      );

      // if (!response.data.status) {
      //   throw new Error(response.data.message);
      // }

      return response;
    } catch (error: any) {
      if (error.response) {
        throw new Error(
          error.response.data.message || 'An error occurred. Please try again later.'
        );
      } else {
        throw new Error('Something went wrong');
      }
    }
  }

  // async updatePaymentViaWebhook({
  //   order_id: reference,
  //   payment_status,
  // }: {
  //   order_id: string;
  //   payment_status: string;
  // }) {
  //   console.log(reference);
  //   const Payment = await PaymentModel.findOne({ reference });

  //   let status = undefined;

  //   if (payment_status.toLowerCase() === 'finished') status = 'success';
  //   else if (
  //     payment_status.toLowerCase() === 'failed' ||
  //     payment_status.toLowerCase() === 'expired' ||
  //     payment_status.toLowerCase() === 'refunded'
  //   )
  //     status = 'failed';
  //   else status = 'pending';

  //   if (!Payment) throw new HttpError('Subscription not found', 404);
  //   Payment.status = status as PAYMENT_STATUS;

  //   Payment.save();

  //   // this.subscriptionService.verifySubscriptionPayment(reference);

  //   return 0;
  // }

  async verifyPayment(reference: string) {
    try {
      const response = await axios.get(
        `${this.nowPaymentBaseURL}/v1/payment/${reference}`,
        {
          headers: {
            [`x-api-key`]: this.nowPaymentApiSecret,
          },
        }
      );

      if (!response.data.status) {
        throw new Error(response.data.message);
      }

      console.log(response.data);

      return response.data.data;
    } catch (error: any) {
      console.log(error);
      if (error.response) {
        throw new Error(
          error.response.data.message || 'An error occurred. Please try again later.'
        );
      } else {
        throw new Error('Something went wrong');
      }
    }
  }

  async createPaymentRecord(userId: string, amount: number, reference: string) {
    const payment = new PaymentModel({
      user: userId,
      amount,
      reference,
      status: PAYMENT_STATUS.PENDING,
    });
    await payment.save();
    return payment;
  }

  async verifyAndUpdatePayment(reference: string) {
    const payment = await PaymentModel.findOne({ reference });
    if (!payment) {
      throw new HttpError('Payment not found', 404);
    }

    if (payment.status !== PAYMENT_STATUS.SUCCESS) {
      console.log(payment, 'payment-service-197');
      // TODO: Still needs being worked on
      const paystackResponse = await this.verifyPayment(reference);

      payment.status =
        paystackResponse.status === 'success'
          ? PAYMENT_STATUS.SUCCESS
          : PAYMENT_STATUS.FAILED;
      payment.paymentMethod = paystackResponse.channel;
      payment.currency = paystackResponse.currency;
      await payment.save();
    }

    return payment;
  }
}
