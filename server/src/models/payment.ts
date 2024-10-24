import { model, Schema } from 'mongoose';
import { IPayment, PAYMENT_STATUS } from '../interfaces';

const paymentSchema = new Schema<IPayment>({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    reference: { type: String, required: true, unique: true },
    status: { type: String, enum: Object.values(PAYMENT_STATUS), default: PAYMENT_STATUS.PENDING },
    paymentMethod: { type: String },
    currency: { type: String, },
    transactionDate: { type: Date, default: Date.now },
    metadata: { type: Schema.Types.Mixed },
}, {
    timestamps: true
});

export const PaymentModel = model<IPayment>('Payment', paymentSchema);