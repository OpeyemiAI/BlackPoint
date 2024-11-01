"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
var error_handler_1 = require("../middlewares/error.handler");
var ratings_1 = require("../models/ratings");
var trades_1 = require("../models/trades");
var users_1 = require("../models/users");
var utils_1 = require("../utils");
var cloudinary_service_1 = __importDefault(require("./cloudinary.service"));
var UserService = /** @class */ (function () {
    function UserService() {
    }
    UserService.prototype.getUserById = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, users_1.UserModel.findById(userId)];
                    case 1:
                        user = _a.sent();
                        if (user)
                            return [2 /*return*/, user];
                        return [2 /*return*/, null];
                }
            });
        });
    };
    UserService.prototype.getUserByEmail = function (email) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, users_1.UserModel.findOne({ email: email })];
                    case 1:
                        user = _a.sent();
                        if (user)
                            return [2 /*return*/, user];
                        return [2 /*return*/, null];
                }
            });
        });
    };
    UserService.prototype.getUserTrades = function () {
        return __awaiter(this, arguments, void 0, function (filter, search, page, limit) {
            var trades, count;
            if (filter === void 0) { filter = {}; }
            if (search === void 0) { search = ''; }
            if (page === void 0) { page = 1; }
            if (limit === void 0) { limit = 10; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        filter = __assign(__assign({}, filter), { status: filter.status || 'published' });
                        if (search) {
                            filter = __assign(__assign({}, filter), { $or: [
                                    { title: { $regex: search, $options: 'i' } },
                                    { description: { $regex: search, $options: 'i' } },
                                ] });
                        }
                        return [4 /*yield*/, trades_1.TradeModel.find(filter)
                                .populate('postedBy')
                                .skip((page - 1) * limit)
                                .limit(limit)
                                .exec()];
                    case 1:
                        trades = _a.sent();
                        return [4 /*yield*/, trades_1.TradeModel.countDocuments(filter)];
                    case 2:
                        count = _a.sent();
                        return [2 /*return*/, {
                                trades: trades,
                                total: count,
                                page: page,
                                pages: Math.ceil(count / limit),
                            }];
                }
            });
        });
    };
    UserService.prototype.getUserTrade = function (userId, tradeId) {
        return __awaiter(this, void 0, void 0, function () {
            var trade;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, trades_1.TradeModel.findOne({ _id: tradeId, user: userId })];
                    case 1:
                        trade = _a.sent();
                        return [2 /*return*/, trade];
                }
            });
        });
    };
    UserService.prototype.getUsers = function () {
        return __awaiter(this, arguments, void 0, function (filter, search, page, limit) {
            var users, count;
            if (filter === void 0) { filter = {}; }
            if (search === void 0) { search = ''; }
            if (page === void 0) { page = 1; }
            if (limit === void 0) { limit = 10; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (search) {
                            filter = __assign(__assign({}, filter), { $or: [
                                    { firstName: { $regex: search, $options: 'i' } },
                                    { lastName: { $regex: search, $options: 'i' } },
                                    { email: { $regex: search, $options: 'i' } },
                                    { phone: { $regex: search, $options: 'i' } },
                                ] });
                        }
                        return [4 /*yield*/, users_1.UserModel.find(filter)
                                .populate('subscription')
                                .skip((page - 1) * limit)
                                .limit(limit)
                                .exec()];
                    case 1:
                        users = _a.sent();
                        return [4 /*yield*/, users_1.UserModel.countDocuments(filter)];
                    case 2:
                        count = _a.sent();
                        return [2 /*return*/, {
                                users: users,
                                total: count,
                                page: page,
                                pages: Math.ceil(count / limit),
                            }];
                }
            });
        });
    };
    UserService.prototype.manageUser = function (id, action) {
        return __awaiter(this, void 0, void 0, function () {
            var values, user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        values = {
                            activate: 'active',
                            block: 'blocked',
                            restrict: 'restricted',
                        };
                        return [4 /*yield*/, users_1.UserModel.findOneAndUpdate({ _id: id }, { status: values[action] }, { new: true })];
                    case 1:
                        user = _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserService.prototype.publishTrade = function (userId, tradeId, payload) {
        return __awaiter(this, void 0, void 0, function () {
            var trade;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, trades_1.TradeModel.findOne({ _id: tradeId, postedBy: userId })];
                    case 1:
                        trade = _a.sent();
                        if (!trade) {
                            throw new error_handler_1.HttpError('Trade not found', 404);
                        }
                        if (trade.status === 'published') {
                            throw new error_handler_1.HttpError('This trade is already published', 400);
                        }
                        trade.status = 'published';
                        // Check if any of the payload changes
                        if (payload.title)
                            trade.title = payload.title;
                        if (payload.currency)
                            trade.currency = payload.currency;
                        if (payload.rate)
                            trade.rate = payload.rate;
                        if (payload.paymentMode)
                            trade.paymentMode = payload.paymentMode;
                        if (payload.description)
                            trade.description = payload.description;
                        return [4 /*yield*/, trade.save()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, trade];
                }
            });
        });
    };
    UserService.prototype.uploadProfilePicture = function (userId, file) {
        return __awaiter(this, void 0, void 0, function () {
            var user, b64, imageFileBuffer, profilePicture;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getUserById(userId)];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            throw new error_handler_1.HttpError('User not found', 404);
                        }
                        if (!file) {
                            throw new error_handler_1.HttpError('Image file can not be empty', 400);
                        }
                        b64 = Buffer.from(file.buffer).toString('base64');
                        imageFileBuffer = 'data:' + file.mimetype + ';base64,' + b64;
                        return [4 /*yield*/, cloudinary_service_1.default.uploadImage(imageFileBuffer, user._id)];
                    case 2:
                        profilePicture = _a.sent();
                        user.profilePicture = profilePicture;
                        return [4 /*yield*/, user.save()];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserService.prototype.updateUser = function (userId, payload) {
        return __awaiter(this, void 0, void 0, function () {
            var allowedFields, filteredPayload, user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        allowedFields = ['firstName', 'lastName', 'phoneNumber', 'profilePicture'];
                        filteredPayload = Object.keys(payload).reduce(function (acc, key) {
                            if (allowedFields.includes(key) &&
                                payload[key] !== undefined &&
                                payload[key] !== null &&
                                payload[key] !== '') {
                                acc[key] = payload[key];
                            }
                            return acc;
                        }, {});
                        if (Object.keys(filteredPayload).length === 0) {
                            throw new error_handler_1.HttpError('No valid fields to update', 400);
                        }
                        return [4 /*yield*/, users_1.UserModel.findByIdAndUpdate(userId, filteredPayload, {
                                new: true,
                            })];
                    case 1:
                        user = _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserService.prototype.deleteUser = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, users_1.UserModel.findOneAndDelete({ _id: userId })];
                    case 1:
                        user = _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    UserService.prototype.changePassword = function (userId, oldPassword, newPassword) {
        return __awaiter(this, void 0, void 0, function () {
            var user, isValidPassword, hashedPassword, updatedUser;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getUserById(userId)];
                    case 1:
                        user = _a.sent();
                        if (!user || !user.password)
                            throw new error_handler_1.HttpError('User not found', 404);
                        return [4 /*yield*/, (0, utils_1.comparePassword)(oldPassword, user.password)];
                    case 2:
                        isValidPassword = _a.sent();
                        if (!isValidPassword)
                            throw new error_handler_1.HttpError('Incorrect old password', 403);
                        return [4 /*yield*/, (0, utils_1.hashPassword)(newPassword)];
                    case 3:
                        hashedPassword = _a.sent();
                        return [4 /*yield*/, users_1.UserModel.findOneAndUpdate({ _id: userId }, { password: hashedPassword }, { new: true })];
                    case 4:
                        updatedUser = _a.sent();
                        return [2 /*return*/, updatedUser && true];
                }
            });
        });
    };
    UserService.prototype.deleteTrade = function (userId, tradeId) {
        return __awaiter(this, void 0, void 0, function () {
            var trade;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, trades_1.TradeModel.findOneAndDelete({ _id: tradeId, user: userId })];
                    case 1:
                        trade = _a.sent();
                        return [2 /*return*/, trade];
                }
            });
        });
    };
    UserService.prototype.updateSubscription = function (userId, subscriptionId) {
        return __awaiter(this, void 0, void 0, function () {
            var user, updatedUser;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getUserById(userId)];
                    case 1:
                        user = _a.sent();
                        if (!user || !user.password)
                            throw new error_handler_1.HttpError('User not found', 404);
                        return [4 /*yield*/, users_1.UserModel.findOneAndUpdate({ _id: userId }, { subscription: subscriptionId }, { new: true }).populate('subscription')];
                    case 2:
                        updatedUser = _a.sent();
                        return [2 /*return*/, updatedUser];
                }
            });
        });
    };
    UserService.prototype.addRating = function (userId, rating, description) {
        return __awaiter(this, void 0, void 0, function () {
            var newRating;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, ratings_1.RatingModel.create({ user: userId, rating: rating })];
                    case 1:
                        newRating = _a.sent();
                        return [4 /*yield*/, users_1.UserModel.updateRating(userId)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, newRating];
                }
            });
        });
    };
    return UserService;
}());
exports.default = UserService;
