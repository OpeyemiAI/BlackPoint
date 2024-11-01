"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var base_controller_1 = __importDefault(require("./base.controller"));
var user_service_1 = __importDefault(require("../services/user.service"));
var trade_schema_1 = require("../validation/trade.schema");
var auth_schema_1 = require("../validation/auth.schema");
var user_schema_1 = require("../validation/user.schema");
var notification_service_1 = __importDefault(require("../services/notification.service"));
var UserController = /** @class */ (function (_super) {
    __extends(UserController, _super);
    function UserController() {
        var _this = _super.call(this) || this;
        _this.userService = new user_service_1.default();
        _this.notificationService = new notification_service_1.default();
        return _this;
    }
    UserController.prototype.getUserTrade = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, tradeId, trade;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userId = req.user.id;
                        tradeId = req.params.id;
                        return [4 /*yield*/, this.userService.getUserTrade(tradeId, userId)];
                    case 1:
                        trade = _a.sent();
                        if (!trade) {
                            return [2 /*return*/, this.error(res, 'Trade not found', 404)];
                        }
                        this.success(res, 'Successfully retrieved trade', 200, trade);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.getUserTrades = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, _a, _b, page, _c, limit, _d, search, status, filter, trades;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        userId = req.user.id;
                        _a = req.query, _b = _a.page, page = _b === void 0 ? 1 : _b, _c = _a.limit, limit = _c === void 0 ? 10 : _c, _d = _a.search, search = _d === void 0 ? '' : _d, status = _a.status;
                        filter = { postedBy: userId };
                        if (status) {
                            filter.status = status;
                        }
                        return [4 /*yield*/, this.userService.getUserTrades(filter, String(search), Number(page), Number(limit))];
                    case 1:
                        trades = _e.sent();
                        this.success(res, 'Successfully retrieved trades', 200, trades);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.getUsers = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b, page, _c, limit, _d, search, users;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        _a = req.query, _b = _a.page, page = _b === void 0 ? 1 : _b, _c = _a.limit, limit = _c === void 0 ? 10 : _c, _d = _a.search, search = _d === void 0 ? '' : _d;
                        return [4 /*yield*/, this.userService.getUsers({}, String(search), Number(page), Number(limit))];
                    case 1:
                        users = _e.sent();
                        this.success(res, 'Successfully retrieved users', 200, users);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.manageUser = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, id, action, user;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this.validate(user_schema_1.manageUserSchema, req.body);
                        _a = req.body, id = _a.id, action = _a.action;
                        return [4 /*yield*/, this.userService.manageUser(id, action)];
                    case 1:
                        user = _b.sent();
                        this.success(res, 'User managed successfully', 200, user);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.deleteUser = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var userId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userId = req.params.id;
                        return [4 /*yield*/, this.userService.deleteUser(userId)];
                    case 1:
                        _a.sent();
                        this.success(res, 'User deleted successfully', 204);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.publishTrade = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, tradeId, trade;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.validate(trade_schema_1.tradeSchema, req.body);
                        userId = req.user.id;
                        tradeId = req.params.id;
                        return [4 /*yield*/, this.userService.publishTrade(userId, tradeId, req.body)];
                    case 1:
                        trade = _a.sent();
                        this.success(res, 'Trade updated successfully', 200, trade);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.deleteTrade = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, tradeId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userId = req.user.id;
                        tradeId = req.params.id;
                        return [4 /*yield*/, this.userService.deleteTrade(userId, tradeId)];
                    case 1:
                        _a.sent();
                        this.success(res, 'Trade deleted successfully', 204);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.changePassword = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var userId;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.validate(auth_schema_1.changePasswordSchema, req.body);
                        userId = req.user.id;
                        return [4 /*yield*/, this.userService.changePassword(userId, req.body.oldPassword, req.body.newPassword)];
                    case 1:
                        _a.sent();
                        this.success(res, 'Password changed successfully', 200);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.updateUserInfo = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.validate(auth_schema_1.updatedUserSchema, req.body);
                        userId = req.user.id;
                        return [4 /*yield*/, this.userService.updateUser(userId, req.body)];
                    case 1:
                        user = _a.sent();
                        this.success(res, 'User updated successfully', 200, user);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.uploadPicture = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userId = req.user.id;
                        return [4 /*yield*/, this.userService.uploadProfilePicture(userId, req.file)];
                    case 1:
                        user = _a.sent();
                        this.success(res, 'Profile picture upload successful', 200, user);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.getUserNotifications = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var userId, notifications;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        userId = req.user.id;
                        return [4 /*yield*/, this.notificationService.getUserNotifications(userId)];
                    case 1:
                        notifications = _a.sent();
                        this.success(res, 'Notifications fetched successfully', 200, notifications);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.markNotificationAsRead = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var notificationId, notification;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        notificationId = req.params.notificationId;
                        return [4 /*yield*/, this.notificationService.markNotificationAsRead(notificationId)];
                    case 1:
                        notification = _a.sent();
                        if (!notification) {
                            return [2 /*return*/, this.error(res, 'Notification not found', 404)];
                        }
                        this.success(res, 'Notification marked as read', 200, notification);
                        return [2 /*return*/];
                }
            });
        });
    };
    UserController.prototype.addRating = function (req, res) {
        return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
            return [2 /*return*/];
        }); });
    };
    return UserController;
}(base_controller_1.default));
exports.default = UserController;
