import { model, Schema } from 'mongoose';
import { ITrade } from '../interfaces';

const tradeSchema = new Schema<ITrade>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    posted_at: { type: Date, required: true, default: Date.now },
    status: {
      type: String,
      enum: ['draft', 'published', 'completed', 'expired'],
      default: 'draft',
    },
    trade_currency: { type: String, required: true, default: 'USD' },
    minRate: { type: String, required: true },
    maxRate: { type: String, required: true },
    views: { type: Number, default: 0 },
    likesCount: { type: Number, default: 0 },
    paymentMode: { type: String, required: true },
    paymentFrom: { type: String, required: true },
    currencysell: { type: String, required: true },
    currencybuy: { type: String, required: true },
    postedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  {
    versionKey: false,
  }
);

export const TradeModel = model<ITrade>('Trade', tradeSchema);
