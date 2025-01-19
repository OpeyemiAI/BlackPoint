import { model, Schema } from 'mongoose';
import { IPlan } from '../interfaces';

const planSchema = new Schema<IPlan>({
    name: { type: String, required: true, unique: true },
    amount: { type: Number, required: true },
    durationInMonths: { type: Number, required: true }
}, { timestamps: true, versionKey: false });

export const PlanModel = model<IPlan>('Plan', planSchema);
