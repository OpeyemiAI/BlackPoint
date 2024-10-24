import { Request, Response } from "express";
import BaseController from "./base.controller";
import MessageService from "../services/message.service";

export default class MessageController extends BaseController {
    private messageService: MessageService;

    constructor() {
        super();
        this.messageService = new MessageService();
    }

    async getMessage(req: Request, res: Response) {
        try {
            return this.success(res, 'Successfully retrieved message', 200, {});
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }


    async sendMessage(req: Request, res: Response) {
        try {
            return {}
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }

    async getConversation(req: Request, res: Response) {
        try {
            // const userId = (req.user as any).id;
            const { conversationId } = req.params;
            const conversation = await this.messageService.getConversation(conversationId)
            return this.success(res, 'Successfully retrieved conversation', 200, conversation);
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }

    async getConversations(req: Request, res: Response) {
        try {
            const userId = (req.user as any).id;
            const conversations = await this.messageService.getConversations(userId);
            return this.success(res, 'Successfully retrieved conversations', 200, conversations);
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }

    async getConversationWithUser(req: Request, res: Response) {
        try {
            const { receiverId } = req.params;
            const userId = (req.user as any).id;
            const conversation = await this.messageService.getConversationBetweenUsers(userId, receiverId);
            return this.success(res, 'Successfully retrieved conversation', 200, conversation);
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }
}