import { model, Schema } from 'mongoose';
import { IRating } from '../interfaces';

const ratingSchema = new Schema<IRating>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  reviewer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, default: 0 },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
}, { versionKey: false });


// Create a unique index to prevent duplicate ratings from the same reviewe
ratingSchema.index({ user: 1, reviewer: 1 }, { unique: true });

export const RatingModel = model<IRating>('Rating', ratingSchema);
