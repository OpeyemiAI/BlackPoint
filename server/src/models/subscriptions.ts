import { model, Schema } from 'mongoose';
import { ISubscription } from '../interfaces';

export const subscriptionSchema = new Schema<ISubscription>(
  {
    type: { type: String, required: true, default: 'free-trial' },
    active: { type: Boolean, default: false },
    startedAt: { type: String, required: true },
    endsAt: { type: String, required: true },
  },
  { timestamps: true }
);

export const SubscriptionModel = model('Subscription', subscriptionSchema);
