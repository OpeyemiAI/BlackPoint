"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var wrapper_1 = __importDefault(require("../utils/wrapper"));
var auth_1 = require("../middlewares/auth");
var message_controller_1 = __importDefault(require("../controllers/message.controller"));
var MessageRoutes = /** @class */ (function () {
    function MessageRoutes() {
        this.router = (0, express_1.Router)();
        this.messageController = new message_controller_1.default();
        this.router.use(auth_1.isAuthenticated);
        this.initializeRoutes();
    }
    MessageRoutes.prototype.initializeRoutes = function () {
        // Initiate message payment
        this.router.post('/messages/send', (0, wrapper_1.default)(this.messageController.sendMessage.bind(this.messageController)));
        // Get all conversations
        this.router.get('/conversations', (0, wrapper_1.default)(this.messageController.getConversations.bind(this.messageController)));
        // Get conversation with a user
        this.router.get('/conversations/user/:receiverId', (0, wrapper_1.default)(this.messageController.getConversationWithUser.bind(this.messageController)));
        // Get a conversation
        this.router.get('/conversations/:conversationId', (0, wrapper_1.default)(this.messageController.getConversation.bind(this.messageController)));
    };
    return MessageRoutes;
}());
var messageRoutes = new MessageRoutes();
exports.default = messageRoutes;
