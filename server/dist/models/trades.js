"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradeModel = void 0;
var mongoose_1 = require("mongoose");
var tradeSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    posted_at: { type: Date, required: true, default: Date.now },
    status: { type: String, enum: ['draft', 'published', 'expired'], default: 'draft' },
    rate: { type: String, required: true },
    views: { type: Number, default: 0 },
    paymentMode: { type: String, required: true },
    currency: { type: String, required: true },
    postedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User' },
});
exports.TradeModel = (0, mongoose_1.model)('Trade', tradeSchema);
