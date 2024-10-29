import { HttpError } from '../middlewares/error.handler';
import { PaymentModel } from '../models/payment';

export default class PaymentService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = 'https://api.paystack.co';
  }

  async getPaymentById(paymentId: string) {
    const payment = await PaymentModel.findOne({ transaction_id: paymentId });
    if (payment) return payment;
    return null;
  }

  async getPayments(filter: any = undefined, page: number = 1, limit: number = 10) {
    const payments = await PaymentModel.find(filter)
      .populate('postedBy')
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();

    const count = await PaymentModel.countDocuments(filter);

    return {
      payments,
      total: count,
      page,
      pages: Math.ceil(count / limit),
    };
  }

  async initializePayment(planId: string, userId: string) {
    const plan = {
      id: 'string',
      amount: 5000,
    };

    // Make sure the plan exists
    if (!plan) throw new HttpError('Invalid plan_id', 400);

    const response = await axios.post(
      `${this.baseUrl}/transaction/initialize`,
      {
        userId,
        amount: Math.round(plan.amount * 100),
        metadata: { planId, userId },
      }, // According to DOCS we multiply the amount by the base unit which is 100 kobo
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    return response.data;
  }
}
