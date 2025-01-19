import { model, Schema } from "mongoose";
import { IRefreshToken } from "../interfaces";

const refreshTokenSchema = new Schema<IRefreshToken>({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    token: { type: String, required: true },
    expiryDate: { type: Date, required: true },
});

export const RefreshTokenModel = model<IRefreshToken>('RefreshToken', refreshTokenSchema);