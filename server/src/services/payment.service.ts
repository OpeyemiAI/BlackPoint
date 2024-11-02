import axios from 'axios';
import { PaymentModel } from '../models/payment';
import { PAYMENT_STATUS } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';

export default class PaymentService {
  private paystackSecretKey: string;
  private paystackBaseURL: string;

  constructor() {
    this.paystackSecretKey = process.env.PAYSTACK_SECRET_KEY!;
    this.paystackBaseURL = 'https://api.paystack.co';
  }

  async getPayments(
    startDate: any,
    endDate: any,
    range: any,
    page: number = 1,
    limit: number = 10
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

    const payments = await query
      .populate('user')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ transactionDate: -1 }) // Sort by most recent
      .exec();

    const count = await PaymentModel.countDocuments(filter);

    return {
      payments,
      total: count,
      page,
      pages: Math.ceil(count / limit),
    };
  }

  async initializePayment(email: string, amount: number, callback_url: string) {
    try {
      const response = await axios.post(
        `${this.paystackBaseURL}/transaction/initialize`,
        {
          email,
          amount: amount * 100,
          callback_url,
        },
        {
          headers: {
            Authorization: `Bearer ${this.paystackSecretKey}`,
          },
        }
      );

      if (!response.data.status) {
        throw new Error(response.data.message);
      }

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

  async verifyPayment(reference: string) {
    try {
      const response = await axios.get(
        `${this.paystackBaseURL}/transaction/verify/${reference}`,
        {
          headers: {
            Authorization: `Bearer ${this.paystackSecretKey}`,
          },
        }
      );

      if (!response.data.status) {
        throw new Error(response.data.message);
      }

      return response.data.data;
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

    const paystackResponse = await this.verifyPayment(reference);

    payment.status =
      paystackResponse.status === 'success'
        ? PAYMENT_STATUS.SUCCESS
        : PAYMENT_STATUS.FAILED;
    await payment.save();

    return payment;
  }

  // async fetchTransactions() {
  //     try {
  //         const response = await axios.get(`${this.paystackBaseURL}/transaction`, {
  //             headers: {
  //                 Authorization: `Bearer ${this.paystackSecretKey}`,
  //             },
  //         });

  //         if (!response.data.status) {
  //             throw new Error(response.data.message);
  //         }

  //         return response.data.data;
  //     } catch (error: any) {
  //         if (error.response) {
  //             throw new Error(error.response.data.message || 'An error occurred. Please try again later.');
  //         } else {
  //             throw new Error('Something went wrong');
  //         }
  //     }
  // }
}
