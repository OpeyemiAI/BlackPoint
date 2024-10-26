import { model, Schema } from "mongoose";
import { INotification, NOTIFICATION_TYPE } from "../interfaces";

const notificationSchema = new Schema<INotification>(
    {
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        title: { type: String, required: true },
        type: { type: String, required: true, enum: Object.values(NOTIFICATION_TYPE), default: NOTIFICATION_TYPE.INFO },
        message: { type: String, required: true },
        isRead: { type: Boolean, default: false },
        date: { type: Date, default: Date.now },
    },
    {
        timestamps: true,
    }
);

export const NotificationModel = model<INotification>('Notification', notificationSchema);