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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var socket_io_1 = require("socket.io");
var utils_1 = require("../utils");
var users_1 = require("../models/users");
var message_service_1 = __importDefault(require("./message.service"));
var notification_service_1 = __importDefault(require("./notification.service"));
var interfaces_1 = require("../interfaces");
var SocketIOService = /** @class */ (function () {
    function SocketIOService(server) {
        this.io = new socket_io_1.Server(server, {
            cors: {
                origin: "*",
            },
        });
        this.messageService = new message_service_1.default();
        this.notificationService = new notification_service_1.default();
        this.initializeSocketEvents();
    }
    SocketIOService.prototype.initializeSocketEvents = function () {
        var _this = this;
        this.io.use(function (socket, next) { return __awaiter(_this, void 0, void 0, function () {
            var token, decoded, _a, error_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        token = socket.handshake.auth.token;
                        if (!token)
                            return [2 /*return*/, next(new Error("Authentication error"))];
                        decoded = (0, utils_1.verifyToken)(token);
                        _a = socket.data;
                        return [4 /*yield*/, users_1.UserModel.findById(decoded.id)];
                    case 1:
                        _a.user = _b.sent();
                        if (!socket.data.user)
                            return [2 /*return*/, next(new Error("User not found"))];
                        return [2 /*return*/, next()];
                    case 2:
                        error_1 = _b.sent();
                        return [2 /*return*/, next(new Error("Authentication error"))];
                    case 3: return [2 /*return*/];
                }
            });
        }); });
        this.io.on('connection', function (socket) {
            var user = socket.data.user;
            console.log("User connected: ".concat(user.id));
            // Emit previous notifications to the user on connection
            _this.notificationService.getUserNotifications(user.id).then(function (notifications) {
                socket.emit('previous_notifications', notifications);
            });
            // Handle user join a chat
            socket.on('join_chat', function (chatId) {
                socket.join(chatId);
                console.log("User ".concat(user.id, " joined chatId ").concat(chatId));
            });
            // Handle sending message to another user
            socket.on('send_message', function (_a) { return __awaiter(_this, [_a], void 0, function (_b) {
                var newMessage, notification;
                var chatId = _b.chatId, sender = _b.sender, receiver = _b.receiver, content = _b.content;
                return __generator(this, function (_c) {
                    switch (_c.label) {
                        case 0:
                            console.log("From SERVER: send message", { chatId: chatId, sender: sender, receiver: receiver, content: content });
                            return [4 /*yield*/, this.messageService.saveMessage(sender, receiver, content)];
                        case 1:
                            newMessage = _c.sent();
                            console.log("From SERVER: new message", newMessage);
                            socket.to(chatId).emit('receive_message', newMessage);
                            return [4 /*yield*/, this.notificationService.createNotification(receiver, 'New Message', "You have received a new message from ".concat(newMessage.sender), interfaces_1.NOTIFICATION_TYPE.MESSAGE)];
                        case 2:
                            notification = _c.sent();
                            socket.to(receiver).emit('new_notification', notification);
                            return [2 /*return*/];
                    }
                });
            }); });
            // Handle reconnection
            socket.on('reconnect', function () {
                console.log("User ".concat(user.id, " reconnected: ").concat(socket.id));
            });
            // Handle "is typing" indicator
            socket.on('is_typing', function (_a) {
                var chatId = _a.chatId, sender = _a.sender;
                _this.io.to(chatId).emit('typing', { sender: sender });
            });
            // Handle user disconnection
            socket.on('disconnect', function () {
                console.log("User disconnected: ".concat(socket.id));
            });
        });
    };
    return SocketIOService;
}());
exports.default = SocketIOService;
