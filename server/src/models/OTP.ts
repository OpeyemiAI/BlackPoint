import { model, Schema } from 'mongoose';
import { IOTP } from '../interfaces';

const otpSchema = new Schema<IOTP>(
    {
        email: { type: String, required: true, unique: true },
        code: { type: String },
        createdAt: { type: Date, default: Date.now, expires: 600 },

    }
);

export const OTPModel = model<IOTP>('OTP', otpSchema);


