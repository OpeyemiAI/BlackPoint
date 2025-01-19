import { model, Schema } from 'mongoose';
import { IActivity } from '../interfaces';

const activitySchema = new Schema<IActivity>(
  {
    type: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    user: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true, versionKey: false }
);

export const ActivityModel = model<IActivity>('Activity', activitySchema);
