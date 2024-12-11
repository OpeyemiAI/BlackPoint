import { INotification, NOTIFICATION_TYPE } from '../interfaces';
import { NotificationModel } from '../models/notification';

export default class NotificationService {
  async createNotification(
    userId: string,
    title: string,
    message: string,
    type?: NOTIFICATION_TYPE
  ): Promise<INotification> {
    const notification = new NotificationModel({
      user: userId,
      title,
      message,
      type: type || NOTIFICATION_TYPE.INFO,
    });
    return await notification.save();
  }

  async getUserNotifications(userId: string): Promise<INotification[]> {
    return await NotificationModel.find({ user: userId }).sort({ createdAt: -1 }).exec();
  }

  async markNotificationAsRead(
    userId: string,
    notificationId: string
  ): Promise<INotification | null> {
    return await NotificationModel.findOneAndUpdate(
      { _id: notificationId, user: userId },
      { isRead: true },
      { new: true }
    );
  }
}
