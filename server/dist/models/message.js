"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConversationModel = exports.conversationSchema = exports.MessageModel = void 0;
var mongoose_1 = require("mongoose");
var messageSchema = new mongoose_1.Schema({
    sender: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    receiver: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
});
exports.MessageModel = (0, mongoose_1.model)('Message', messageSchema);
exports.conversationSchema = new mongoose_1.Schema({
    participants: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'User' }],
    messages: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'Message' }],
    lastMessage: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Message' },
});
exports.ConversationModel = (0, mongoose_1.model)('Conversation', exports.conversationSchema);
