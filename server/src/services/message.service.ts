import { HttpError } from "../middlewares/error.handler";
import { ConversationModel, MessageModel } from "../models/message";
import { Schema } from "mongoose";
import { UserModel } from "../models/users";

export default class MessageService {

    async saveMessage(senderId: string, receiverId: string, content: string) {
        const message = new MessageModel({
            sender: senderId,
            receiver: receiverId,
            content,
            timestamp: new Date(),
        });
        await message.save();

        let conversation = await ConversationModel.findOne({
            participants: { $all: [senderId, receiverId] },
        });

        if (!conversation) {
            conversation = new ConversationModel({
                participants: [senderId, receiverId],
            });
            await conversation.save();
        }
        conversation.messages.push(message._id as Schema.Types.ObjectId);
        conversation.lastMessage = message._id as Schema.Types.ObjectId;
        await conversation.save();

        return message;
    }

    async getConversations(userId: string) {
        // Find all conversations that include the user as a participant
        const conversations = await ConversationModel.find({
            participants: userId
        })
            .populate('lastMessage')
            .populate('participants')
            .sort({ 'lastMessage.timestamp': -1 }) // Sorts conversations by the timestamp of the last message
            .exec();
        return conversations;
    }

    async getConversation(conversationId: string) {
        // Find the conversation by its _id
        const conversation = await ConversationModel.findById(conversationId)
            .populate({
                path: 'messages',
                populate: {
                    path: 'sender',
                }
            }).populate({ path: 'participants' })
            .exec();
        return conversation;
    }

    async getConversationBetweenUsers(senderId: string, receiverId: string) {
        try {
            console.log({ senderId, receiverId })
            const sender = await UserModel.findById(senderId);
            const receiver = await UserModel.findById(receiverId);

            console.log({ sender, receiver })

            if (!sender || !receiver) {
                throw new HttpError("Both users must exist to start a conversation", 400);
            }
            // Find the conversation between two users
            let conversation = await ConversationModel.findOne({
                participants: { $all: [senderId, receiverId] }
            }).populate({
                path: 'messages',
                populate: {
                    path: 'sender',
                    // select: '_id name' // Populating sender's _id and name in the message
                }
            }).exec();

            // If no conversation exists, create a new one
            if (!conversation) {
                conversation = new ConversationModel({
                    participants: [senderId, receiverId],
                    messages: []
                });

                await conversation.save();
            }
            return conversation;
        } catch (error: any) {
            console.log(error)
            throw new Error(error)
        }
    }


}