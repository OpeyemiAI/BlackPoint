import { Server } from "socket.io";
import { verifyToken } from "../utils";
import { UserModel } from "../models/users";
import MessageService from "./message.service";
import NotificationService from "./notification.service";
import { NOTIFICATION_TYPE } from "../interfaces";

const onlineUsers: { [userId: string]: boolean } = {}
export default class SocketIOService {
    private io: Server;
    private messageService: MessageService;
    private notificationService: NotificationService;

    constructor(server: any) {
        this.io = new Server(server, {
            cors: {
                origin: "*",
            },
        });
        this.messageService = new MessageService();
        this.notificationService = new NotificationService();
        this.initializeSocketEvents();
    }


    private initializeSocketEvents(): void {
        this.io.use(async (socket, next) => {
            try {
                const token = socket.handshake.auth.token;
                if (!token) return next(new Error("Authentication error"));

                const decoded = verifyToken(token)
                socket.data.user = await UserModel.findById(decoded.id);

                if (!socket.data.user) return next(new Error("User not found"));

                return next();
            } catch (error) {
                return next(new Error("Authentication error"));
            }
        });

        this.io.on('connection', (socket) => {
            const user = socket.data.user;

            // Broadcast to others that the user is online
            socket.broadcast.emit('online_status', { userId: user.id, status: 'online' });

            socket.join(user.id);


            // Emit previous notifications to the user on connection
            this.notificationService.getUserNotifications(user.id).then((notifications) => {
                socket.emit('previous_notifications', notifications);
            });

            // Handle user join a chat
            socket.on('join_chat', (chatId) => {
                socket.join(chatId);
            });

            // Handle sending message to another user
            socket.on('send_message', async ({ chatId, sender, receiver, content }) => {
                const newMessage = await this.messageService.saveMessage(sender, receiver, content);
                socket.to(chatId).emit('receive_message', newMessage);

                const notification = await this.notificationService.createNotification(
                    receiver,
                    'New Message',
                    `You have received a new message from ${user.firstName} ${user.lastName}`,
                    NOTIFICATION_TYPE.MESSAGE
                );
                this.io.to(receiver).emit('new_notification', notification);
            });


            socket.on('user_online', ({ userId }) => {
                onlineUsers[userId] = true; // Mark the user as online
                socket.data.user = { _id: userId }; // Store user data on the socket

                // Notify other clients about this user's online status
                socket.broadcast.emit('online_status', { userId, status: 'online' });

                // Send the current list of online users to the newly connected client
                socket.emit('current_online_users', onlineUsers);
            });

            // Handle "is typing" indicator
            socket.on('is_typing', ({ chatId, sender }) => {
                this.io.to(chatId).emit('typing', { sender });
            });


            // Handle user disconnection
            socket.on('disconnect', async () => {
                if (user.id && onlineUsers[user.id]) {
                    delete onlineUsers[user.id]; // Remove the user from the online list
                    // io.emit('online_status', { userId, status: 'offline' }); // Notify all clients
                    socket.broadcast.emit('online_status', { userId: user.id, status: 'offline' });
                }
                const user1 = await UserModel.findByIdAndUpdate(user.id, { lastSeen: new Date() })
            });
        });
    }

}