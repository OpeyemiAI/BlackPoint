import { model, Schema } from 'mongoose';
import { IBank } from '../interfaces';

const bankSchema = new Schema<IBank>({
    name: { type: String, required: true, unique: true },
    code: { type: String, required: true },

}, { timestamps: false, versionKey: false });

export const BankModel = model<IBank>('Bank', bankSchema);
