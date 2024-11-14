import { model, Schema, Types } from 'mongoose';
import { IUserInteraction } from '../interfaces';

const userInteractionSchema = new Schema<IUserInteraction>({
    user: { type: Types.ObjectId, ref: 'User' },
    trade: { type: Types.ObjectId, ref: 'Trade', required: true },
    action: { type: String, required: true, enum: ['view', 'like', 'click'] },
    ip: { type: String },
    timestamp: { type: Date, default: Date.now },
});

export const UserInteractionModel = model<IUserInteraction>('UserInteraction', userInteractionSchema);