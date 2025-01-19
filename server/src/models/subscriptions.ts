import { model, Schema } from 'mongoose';
import { ISubscription, SUBSCRIPTION_STATUS, SUBSCRIPTION_TYPE } from '../interfaces';

const subscriptionSchema = new Schema<ISubscription>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: Object.values(SUBSCRIPTION_STATUS), default: SUBSCRIPTION_STATUS.ACTIVE },

    type: { type: String, enum: Object.values(SUBSCRIPTION_TYPE), required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    payment: { type: Schema.Types.ObjectId, ref: 'Payment' },
  },
  { timestamps: true, versionKey: false }
);

export const SubscriptionModel = model('Subscription', subscriptionSchema);
