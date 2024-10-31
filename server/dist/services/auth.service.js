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
var mongoose_1 = require("mongoose");
var error_handler_1 = require("../middlewares/error.handler");
var users_1 = require("../models/users");
var utils_1 = require("../utils");
var mail_service_1 = __importDefault(require("./mail.service"));
var OTP_1 = require("../models/OTP");
var subscription_service_1 = __importDefault(require("./subscription.service"));
var refreshToken_1 = require("../models/refreshToken");
var config_1 = __importDefault(require("../config"));
var AuthService = /** @class */ (function () {
    function AuthService() {
        this.subscriptionService = new subscription_service_1.default();
    }
    AuthService.prototype.generateAndSendOTP = function (user) {
        return __awaiter(this, void 0, void 0, function () {
            var email, firstName, code;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        email = user.email, firstName = user.firstName;
                        // Delete any existing OTP code for the user
                        return [4 /*yield*/, OTP_1.OTPModel.deleteOne({ email: email })];
                    case 1:
                        // Delete any existing OTP code for the user
                        _a.sent();
                        code = (0, utils_1.generateOTP)();
                        return [4 /*yield*/, OTP_1.OTPModel.create({
                                email: email,
                                code: code,
                            })];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, mail_service_1.default.sendVerificationCode(email, firstName, code)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AuthService.prototype.saveRefreshToken = function (userId, token, expiryDate) {
        return __awaiter(this, void 0, void 0, function () {
            var existingToken, refreshToken;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, refreshToken_1.RefreshTokenModel.findOne({ user: userId })];
                    case 1:
                        existingToken = _a.sent();
                        if (!existingToken) return [3 /*break*/, 3];
                        // Update the existing token and expiry date
                        existingToken.token = token;
                        existingToken.expiryDate = expiryDate;
                        return [4 /*yield*/, existingToken.save()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, existingToken];
                    case 3:
                        refreshToken = new refreshToken_1.RefreshTokenModel({ user: userId, token: token, expiryDate: expiryDate });
                        return [4 /*yield*/, refreshToken.save()];
                    case 4:
                        _a.sent();
                        return [2 /*return*/, refreshToken];
                }
            });
        });
    };
    AuthService.prototype.getUserById = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, users_1.UserModel.findById(userId).populate('subscription')];
                    case 1:
                        user = _a.sent();
                        if (user)
                            return [2 /*return*/, user];
                        return [2 /*return*/, null];
                }
            });
        });
    };
    AuthService.prototype.getUserByEmail = function (email) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, users_1.UserModel.findOne({ email: email }).populate('subscription')];
                    case 1:
                        user = _a.sent();
                        if (user)
                            return [2 /*return*/, user];
                        return [2 /*return*/, null];
                }
            });
        });
    };
    AuthService.prototype.createUser = function (payload) {
        return __awaiter(this, void 0, void 0, function () {
            var userExists, _a, session, user, freeTrialSubscription, token, _b, refreshToken, expiryDate, error_1;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, this.getUserByEmail(payload.email)];
                    case 1:
                        userExists = _c.sent();
                        if (userExists)
                            throw new Error('User already exists');
                        if (!payload.password) return [3 /*break*/, 3];
                        _a = payload;
                        return [4 /*yield*/, (0, utils_1.hashPassword)(payload.password)];
                    case 2:
                        _a.password = _c.sent();
                        _c.label = 3;
                    case 3: return [4 /*yield*/, (0, mongoose_1.startSession)()];
                    case 4:
                        session = _c.sent();
                        session.startTransaction();
                        _c.label = 5;
                    case 5:
                        _c.trys.push([5, 13, , 15]);
                        return [4 /*yield*/, users_1.UserModel.create([payload], { session: session })];
                    case 6:
                        user = _c.sent();
                        return [4 /*yield*/, this.subscriptionService.createFreeTrialSubscription(user[0]._id, session)];
                    case 7:
                        freeTrialSubscription = _c.sent();
                        user[0].subscription = freeTrialSubscription._id;
                        if (!!user[0].isVerified) return [3 /*break*/, 9];
                        return [4 /*yield*/, this.generateAndSendOTP(user[0])];
                    case 8:
                        _c.sent();
                        _c.label = 9;
                    case 9: return [4 /*yield*/, user[0].save({ session: session })];
                    case 10:
                        _c.sent();
                        return [4 /*yield*/, session.commitTransaction()];
                    case 11:
                        _c.sent();
                        session.endSession();
                        token = (0, utils_1.generateToken)({ id: user[0].id, email: user[0].email });
                        _b = (0, utils_1.generateRefreshToken)(user[0].id), refreshToken = _b.refreshToken, expiryDate = _b.expiryDate;
                        return [4 /*yield*/, this.saveRefreshToken(user[0].id, refreshToken, expiryDate)];
                    case 12:
                        _c.sent();
                        return [2 /*return*/, { token: token, refreshToken: refreshToken, user: user[0].toJSON() }];
                    case 13:
                        error_1 = _c.sent();
                        return [4 /*yield*/, session.abortTransaction()];
                    case 14:
                        _c.sent();
                        session.endSession();
                        throw new error_handler_1.HttpError('Failed to create user', 500);
                    case 15: return [2 /*return*/];
                }
            });
        });
    };
    AuthService.prototype.login = function (email, password) {
        return __awaiter(this, void 0, void 0, function () {
            var user, isValidPassword, token, _a, refreshToken, expiryDate;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.getUserByEmail(email)];
                    case 1:
                        user = _b.sent();
                        if (!user)
                            throw new error_handler_1.HttpError('Invalid email or password', 404);
                        if (user.isGoogleUser && !user.password) {
                            throw new error_handler_1.HttpError('Sign in with Google', 400);
                        }
                        return [4 /*yield*/, (0, utils_1.comparePassword)(password, user.password)];
                    case 2:
                        isValidPassword = _b.sent();
                        if (!isValidPassword)
                            throw new error_handler_1.HttpError('Invalid email or password', 401);
                        token = (0, utils_1.generateToken)({ id: user.id, email: user.email });
                        _a = (0, utils_1.generateRefreshToken)(user.id), refreshToken = _a.refreshToken, expiryDate = _a.expiryDate;
                        return [4 /*yield*/, this.saveRefreshToken(user.id, refreshToken, expiryDate)];
                    case 3:
                        _b.sent();
                        return [2 /*return*/, { token: token, refreshToken: refreshToken, user: user.toJSON() }];
                }
            });
        });
    };
    AuthService.prototype.refreshAccessToken = function (refreshToken) {
        return __awaiter(this, void 0, void 0, function () {
            var payload, savedToken, user, token;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        payload = (0, utils_1.verifyToken)(refreshToken, true);
                        return [4 /*yield*/, refreshToken_1.RefreshTokenModel.findOne({ user: payload.id, token: refreshToken })];
                    case 1:
                        savedToken = _a.sent();
                        if (!savedToken || savedToken.expiryDate < new Date()) {
                            throw new error_handler_1.HttpError('Invalid or expired refresh token', 403);
                        }
                        return [4 /*yield*/, this.getUserById(payload.id)];
                    case 2:
                        user = _a.sent();
                        if (!user)
                            throw new error_handler_1.HttpError('Account not found', 404);
                        token = (0, utils_1.generateToken)({ id: user.id, email: user.email });
                        return [2 /*return*/, token];
                }
            });
        });
    };
    AuthService.prototype.changePassword = function (userId, oldPassword, newPassword) {
        return __awaiter(this, void 0, void 0, function () {
            var user, isValidPassword, hashedPassword;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getUserById(userId)];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            throw new error_handler_1.HttpError('Account not found', 404);
                        if (user.isGoogleUser) {
                            throw new error_handler_1.HttpError('Password change not allowed for Google users', 400);
                        }
                        return [4 /*yield*/, (0, utils_1.comparePassword)(oldPassword, user.password)];
                    case 2:
                        isValidPassword = _a.sent();
                        if (!isValidPassword)
                            throw new error_handler_1.HttpError('Invalid old password', 401);
                        return [4 /*yield*/, (0, utils_1.hashPassword)(newPassword)];
                    case 3:
                        hashedPassword = _a.sent();
                        return [4 /*yield*/, user.updateOne({ password: hashedPassword })];
                    case 4:
                        _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    AuthService.prototype.forgotPassword = function (email) {
        return __awaiter(this, void 0, void 0, function () {
            var user, code, token, resetLink;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getUserByEmail(email)];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            throw new error_handler_1.HttpError('User not found', 404);
                        // Check if the user is an Oauth User
                        if (!user.password || user.isGoogleUser) {
                            throw new error_handler_1.HttpError('Login with Google', 400);
                        }
                        code = (0, utils_1.generateOTP)();
                        token = (0, utils_1.generateToken)({ id: user.id, code: code }, '5m');
                        resetLink = "".concat(config_1.default.frontendUrl, "/change-password?token=").concat(token);
                        // SEND PASSWORD RESET LINK TO USER MAIL
                        return [4 /*yield*/, mail_service_1.default.sendResetPasswordMail(user.email, user.firstName, resetLink)];
                    case 2:
                        // SEND PASSWORD RESET LINK TO USER MAIL
                        _a.sent();
                        return [2 /*return*/, token];
                }
            });
        });
    };
    AuthService.prototype.resetPassword = function (token, newPassword) {
        return __awaiter(this, void 0, void 0, function () {
            var payload, user, hashedPassword;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        payload = (0, utils_1.verifyToken)(token);
                        return [4 /*yield*/, this.getUserById(payload.id)];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            throw new error_handler_1.HttpError('User not found', 404);
                        return [4 /*yield*/, (0, utils_1.hashPassword)(newPassword)];
                    case 2:
                        hashedPassword = _a.sent();
                        return [4 /*yield*/, user.updateOne({ password: hashedPassword })];
                    case 3:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AuthService.prototype.resendVerificationCode = function (email) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getUserByEmail(email)];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            throw new error_handler_1.HttpError('Account not found', 404);
                        if (!!user.isVerified) return [3 /*break*/, 3];
                        // Generate a new verification token, link and send to user's email address
                        return [4 /*yield*/, this.generateAndSendOTP(user)];
                    case 2:
                        // Generate a new verification token, link and send to user's email address
                        _a.sent();
                        _a.label = 3;
                    case 3: return [2 /*return*/, user.isVerified];
                }
            });
        });
    };
    AuthService.prototype.verifyEmailOTP = function (email, otp) {
        return __awaiter(this, void 0, void 0, function () {
            var savedOTP, user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, OTP_1.OTPModel.findOne({ email: email })];
                    case 1:
                        savedOTP = _a.sent();
                        if (!savedOTP || savedOTP.code !== otp) {
                            throw new error_handler_1.HttpError('Invalid or expired OTP');
                        }
                        return [4 /*yield*/, users_1.UserModel.findOneAndUpdate({ email: email }, { isVerified: true }, { new: true })];
                    case 2:
                        user = _a.sent();
                        return [4 /*yield*/, OTP_1.OTPModel.deleteOne({ email: email })];
                    case 3:
                        _a.sent();
                        return [2 /*return*/, user];
                }
            });
        });
    };
    return AuthService;
}());
exports.default = AuthService;
