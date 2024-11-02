import { model, Schema } from 'mongoose';
import { IPayment, PAYMENT_STATUS } from '../interfaces';

const paymentSchema = new Schema<IPayment>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  reference: { type: String, required: true, unique: true },
  status: {
    type: String,
    enum: Object.values(PAYMENT_STATUS),
    default: PAYMENT_STATUS.PENDING,
  },
  // paymentMethod: { type: String, required: true },
  // currency: { type: String, required: true },
  transactionDate: { type: Date, default: Date.now },
  metadata: { type: Schema.Types.Mixed },
});

export const PaymentModel = model<IPayment>('Payment', paymentSchema);
