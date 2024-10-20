"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentModel = void 0;
var mongoose_1 = require("mongoose");
var interfaces_1 = require("../interfaces");
var paymentSchema = new mongoose_1.Schema({
    user: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    reference: { type: String, required: true, unique: true },
    status: { type: String, enum: Object.values(interfaces_1.PAYMENT_STATUS), default: interfaces_1.PAYMENT_STATUS.PENDING },
    paymentMethod: { type: String, required: true },
    currency: { type: String, required: true },
    transactionDate: { type: Date, default: Date.now },
    metadata: { type: mongoose_1.Schema.Types.Mixed },
});
exports.PaymentModel = (0, mongoose_1.model)('Payment', paymentSchema);
