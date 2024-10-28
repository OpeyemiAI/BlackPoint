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
var auth_service_1 = __importDefault(require("../services/auth.service"));
var base_controller_1 = __importDefault(require("./base.controller"));
var auth_schema_1 = require("../validation/auth.schema");
var accessCookie = process.env.ACCESS_COOKIE_NAME;
var resetCookie = process.env.PASSWORD_COOKIE_NAME;
var domain = process.env.DOMAIN;
var AuthController = /** @class */ (function (_super) {
    __extends(AuthController, _super);
    function AuthController() {
        var _this = _super.call(this) || this;
        _this.authService = new auth_service_1.default();
        return _this;
    }
    AuthController.prototype.getUser = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.authService.getUserById(req.user.id)];
                    case 1:
                        user = _a.sent();
                        if (user) {
                            this.success(res, 'Successfully retrieved User', 200, user);
                        }
                        else {
                            this.error(res, 'User not found', 404);
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    AuthController.prototype.register = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, user, token, refreshToken;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this.validate(auth_schema_1.signupSchema, req.body);
                        return [4 /*yield*/, this.authService.createUser(req.body)];
                    case 1:
                        _a = _b.sent(), user = _a.user, token = _a.token, refreshToken = _a.refreshToken;
                        if (user) {
                            res.cookie(accessCookie, token, { httpOnly: true, secure: true });
                            return [2 /*return*/, this.success(res, 'User created', 201, { token: token, refreshToken: refreshToken, user: user })];
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    AuthController.prototype.login = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, user, token, refreshToken;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this.validate(auth_schema_1.loginSchema, req.body);
                        return [4 /*yield*/, this.authService.login(req.body.email, req.body.password)];
                    case 1:
                        _a = _b.sent(), user = _a.user, token = _a.token, refreshToken = _a.refreshToken;
                        if (user) {
                            res.cookie(accessCookie, token, { httpOnly: true, secure: true });
                            return [2 /*return*/, this.success(res, 'Login successful', 200, { token: token, refreshToken: refreshToken, user: user })];
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    AuthController.prototype.refreshAccessToken = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var refreshToken, token, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        refreshToken = req.cookies.refreshToken || req.body.refreshToken;
                        console.log({ refreshToken: refreshToken, body: req.body });
                        if (!refreshToken)
                            return [2 /*return*/, this.error(res, 'Refresh token required', 401)];
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.authService.refreshAccessToken(refreshToken)];
                    case 2:
                        token = _a.sent();
                        res.cookie(accessCookie, token, { httpOnly: true, secure: true });
                        return [2 /*return*/, this.success(res, 'Access token refreshed', 200, { token: token })];
                    case 3:
                        error_1 = _a.sent();
                        return [2 /*return*/, this.error(res, 'Invalid or expired refresh token', 403)];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    AuthController.prototype.forgotPassword = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var token;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.validate(auth_schema_1.emailSchema, req.body);
                        return [4 /*yield*/, this.authService.forgotPassword(req.body.email)];
                    case 1:
                        token = _a.sent();
                        if (token) {
                            res.cookie(resetCookie, token, { httpOnly: true, secure: true });
                            this.success(res, 'Password reset link sent', 200);
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    AuthController.prototype.resetPassword = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, token, password;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = req.body, token = _a.token, password = _a.password;
                        return [4 /*yield*/, this.authService.resetPassword(token, password)];
                    case 1:
                        _b.sent();
                        this.success(res, 'Password reset successfully', 200);
                        return [2 /*return*/];
                }
            });
        });
    };
    AuthController.prototype.verifyEmail = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, email, otp, user;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        this.validate(auth_schema_1.otpSchema, req.body);
                        _a = req.body, email = _a.email, otp = _a.otp;
                        return [4 /*yield*/, this.authService.verifyEmailOTP(email, otp)];
                    case 1:
                        user = _b.sent();
                        this.success(res, 'OTP verified successfully', 200, user);
                        return [2 /*return*/];
                }
            });
        });
    };
    AuthController.prototype.resendEmailOTP = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            var isVerified;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.validate(auth_schema_1.emailSchema, req.body);
                        return [4 /*yield*/, this.authService.resendVerificationCode(req.body.email)];
                    case 1:
                        isVerified = _a.sent();
                        if (isVerified) {
                            return [2 /*return*/, this.success(res, 'OTP verified successfully', 200)];
                        }
                        else {
                            return [2 /*return*/, this.success(res, 'OTP resent successfully', 200)];
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    AuthController.prototype.logout = function (req, res) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                res.clearCookie(accessCookie);
                res.clearCookie(resetCookie);
                this.success(res, 'Logged out successfully', 200);
                return [2 /*return*/];
            });
        });
    };
    return AuthController;
}(base_controller_1.default));
exports.default = AuthController;
