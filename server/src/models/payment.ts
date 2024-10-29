import { model, Schema } from 'mongoose';
import { IPayment } from '../interfaces';

const paymentSchema = new Schema<IPayment>(
  {
    amount: {
      type: Number,
    },
    method: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
    },
    transaction_id: {
      type: String,
      required: true,
    },
    user: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const PaymentModel = model('Payment', paymentSchema);
