import { model, Schema } from 'mongoose';
import { ICurrency } from '../interfaces';

const currencySchema = new Schema<ICurrency>({
  name: { type: String, required: true },
  symbol: { type: String, required: true },
  active: { type: Boolean, default: true },
  rate: { type: Number, required: true },
});

export const CurrencyModel = model('Currency', currencySchema);
