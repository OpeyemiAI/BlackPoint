"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionModel = void 0;
var mongoose_1 = require("mongoose");
var interfaces_1 = require("../interfaces");
var subscriptionSchema = new mongoose_1.Schema({
    user: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: Object.values(interfaces_1.SUBSCRIPTION_STATUS), default: interfaces_1.SUBSCRIPTION_STATUS.ACTIVE },
    type: { type: String, enum: Object.values(interfaces_1.SUBSCRIPTION_TYPE), required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    payment: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Payment' },
}, { timestamps: true });
exports.SubscriptionModel = (0, mongoose_1.model)('Subscription', subscriptionSchema);
