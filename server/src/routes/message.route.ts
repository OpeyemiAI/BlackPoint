import { Router } from 'express';
import useWrapper from '../utils/wrapper';
import { isAuthenticated } from '../middlewares/auth';
import MessageController from '../controllers/message.controller';



class MessageRoutes {
  router: Router;
  messageController: MessageController;

  constructor() {
    this.router = Router();
    this.messageController = new MessageController();
    this.router.use(isAuthenticated);
    this.initializeRoutes();
  }

  initializeRoutes() {
    // Initiate message payment
    this.router.post(
      '/messages/send',
      useWrapper(this.messageController.sendMessage.bind(this.messageController))
    );

    // Get all conversations
    this.router.get(
      '/conversations',
      useWrapper(this.messageController.getConversations.bind(this.messageController))
    );

    // Get conversation with a user
    this.router.get(
      '/conversations/user/:receiverId',
      useWrapper(this.messageController.getConversationWithUser.bind(this.messageController))
    );

    // Get a conversation
    this.router.get(
      '/conversations/:conversationId',
      useWrapper(this.messageController.getConversation.bind(this.messageController))
    );


  }
}

const messageRoutes = new MessageRoutes();
export default messageRoutes;
