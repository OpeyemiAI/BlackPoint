"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var error_handler_1 = require("../middlewares/error.handler");
var message_1 = require("../models/message");
var users_1 = require("../models/users");
var MessageService = /** @class */ (function () {
    function MessageService() {
    }
    MessageService.prototype.saveMessage = function (senderId, receiverId, content) {
        return __awaiter(this, void 0, void 0, function () {
            var message, conversation;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        message = new message_1.MessageModel({
                            sender: senderId,
                            receiver: receiverId,
                            content: content,
                            timestamp: new Date(),
                        });
                        return [4 /*yield*/, message.save()];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, message_1.ConversationModel.findOne({
                                participants: { $all: [senderId, receiverId] },
                            })];
                    case 2:
                        conversation = _a.sent();
                        if (!!conversation) return [3 /*break*/, 4];
                        conversation = new message_1.ConversationModel({
                            participants: [senderId, receiverId],
                        });
                        return [4 /*yield*/, conversation.save()];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4:
                        conversation.messages.push(message._id);
                        conversation.lastMessage = message._id;
                        return [4 /*yield*/, conversation.save()];
                    case 5:
                        _a.sent();
                        return [2 /*return*/, message];
                }
            });
        });
    };
    MessageService.prototype.getConversations = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var conversations;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, message_1.ConversationModel.find({
                            participants: userId
                        })
                            .populate('lastMessage')
                            .populate('participants')
                            .sort({ 'lastMessage.timestamp': -1 }) // Sorts conversations by the timestamp of the last message
                            .exec()];
                    case 1:
                        conversations = _a.sent();
                        return [2 /*return*/, conversations];
                }
            });
        });
    };
    MessageService.prototype.getConversation = function (conversationId) {
        return __awaiter(this, void 0, void 0, function () {
            var conversation;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, message_1.ConversationModel.findById(conversationId)
                            .populate({
                            path: 'messages',
                            populate: {
                                path: 'sender',
                            }
                        }).populate({ path: 'participants' })
                            .exec()];
                    case 1:
                        conversation = _a.sent();
                        return [2 /*return*/, conversation];
                }
            });
        });
    };
    MessageService.prototype.getConversationBetweenUsers = function (senderId, receiverId) {
        return __awaiter(this, void 0, void 0, function () {
            var sender, receiver, conversation, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 6, , 7]);
                        return [4 /*yield*/, users_1.UserModel.findById(senderId)];
                    case 1:
                        sender = _a.sent();
                        return [4 /*yield*/, users_1.UserModel.findById(receiverId)];
                    case 2:
                        receiver = _a.sent();
                        if (!sender || !receiver) {
                            throw new error_handler_1.HttpError("Both users must exist to start a conversation", 400);
                        }
                        return [4 /*yield*/, message_1.ConversationModel.findOne({
                                participants: { $all: [senderId, receiverId] }
                            }).populate({
                                path: 'messages',
                                populate: {
                                    path: 'sender',
                                    // select: '_id name' // Populating sender's _id and name in the message
                                }
                            }).exec()];
                    case 3:
                        conversation = _a.sent();
                        if (!!conversation) return [3 /*break*/, 5];
                        conversation = new message_1.ConversationModel({
                            participants: [senderId, receiverId],
                            messages: []
                        });
                        return [4 /*yield*/, conversation.save()];
                    case 4:
                        _a.sent();
                        _a.label = 5;
                    case 5: return [2 /*return*/, conversation];
                    case 6:
                        error_1 = _a.sent();
                        throw new Error(error_1);
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    return MessageService;
}());
exports.default = MessageService;
