"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OTPModel = void 0;
var mongoose_1 = require("mongoose");
var otpSchema = new mongoose_1.Schema({
    email: { type: String, required: true, unique: true },
    code: { type: String },
    createdAt: { type: Date, default: Date.now, expires: 600 },
});
exports.OTPModel = (0, mongoose_1.model)('OTP', otpSchema);
