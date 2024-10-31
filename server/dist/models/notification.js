"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationModel = void 0;
var mongoose_1 = require("mongoose");
var interfaces_1 = require("../interfaces");
var notificationSchema = new mongoose_1.Schema({
    user: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    type: { type: String, required: true, enum: Object.values(interfaces_1.NOTIFICATION_TYPE), default: interfaces_1.NOTIFICATION_TYPE.INFO },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false },
    date: { type: Date, default: Date.now },
}, {
    timestamps: true,
});
exports.NotificationModel = (0, mongoose_1.model)('Notification', notificationSchema);
