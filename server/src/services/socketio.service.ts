import { Server } from "socket.io";
import { verifyToken } from "../utils";
import { UserModel } from "../models/users";
import MessageService from "./message.service";

export default class SocketIOService {
    private io: Server;
    private messageService: MessageService;

    constructor(server: any) {
        this.io = new Server(server, {
            cors: {
                origin: "*",
            },
        });
        this.messageService = new MessageService();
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
            console.log(`User connected: ${user.id}`);


            // Handle user join a chat
            socket.on('join_chat', (chatId) => {
                socket.join(chatId);
                console.log(`User ${user.id} joined chatId ${chatId}`);
            });

            // Handle sending message to another user
            socket.on('send_message', async ({ chatId, sender, receiver, content }) => {
                console.log("From SERVER: send message", { chatId, sender, receiver, content })
                const newMessage = await this.messageService.saveMessage(sender, receiver, content);
                console.log("From SERVER: new message", newMessage)

                this.io.to(chatId).emit('receive_message', newMessage);
            });

            // Handle reconnection
            socket.on('reconnect', () => {
                console.log(`User ${user.id} reconnected: ${socket.id}`);
            });

            // Handle "is typing" indicator
            socket.on('is_typing', ({ chatId, sender }) => {
                this.io.to(chatId).emit('typing', { sender });
            });


            // Handle user disconnection
            socket.on('disconnect', () => {
                console.log(`User disconnected: ${socket.id}`);
            });
        });
    }

}