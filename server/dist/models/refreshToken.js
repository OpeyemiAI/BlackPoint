"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefreshTokenModel = void 0;
var mongoose_1 = require("mongoose");
var refreshTokenSchema = new mongoose_1.Schema({
    user: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    token: { type: String, required: true },
    expiryDate: { type: Date, required: true },
});
exports.RefreshTokenModel = (0, mongoose_1.model)('RefreshToken', refreshTokenSchema);
