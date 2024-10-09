import { model, Schema } from 'mongoose';
import { ITrade } from '../interfaces';

const tradeSchema = new Schema<ITrade>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  posted_at: { type: String, required: true },
  status: { type: String, required: true },
  rate: { type: String, required: true },
  views: { type: String, required: true },
  paymentMode: { type: String, required: true },
  currency: { type: String, required: true },
  postedBy: { type: Schema.Types.ObjectId, ref: 'User' },
});

export const TradeModel = model('Trade', tradeSchema);
