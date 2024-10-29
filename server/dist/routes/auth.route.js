"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var wrapper_1 = __importDefault(require("../utils/wrapper"));
var auth_controller_1 = __importDefault(require("../controllers/auth.controller"));
var oauth_service_1 = require("../services/oauth.service");
var auth_1 = require("../middlewares/auth");
var AuthRoutes = /** @class */ (function () {
    function AuthRoutes() {
        this.router = (0, express_1.Router)();
        this.AuthController = new auth_controller_1.default();
        this.path = '/auth';
        this.initializeRoutes();
    }
    AuthRoutes.prototype.initializeRoutes = function () {
        this.router.get("".concat(this.path, "/google"), function (req, res, next) {
            oauth_service_1.oAuthService.getGoogleLoginURL(req, res, next);
        });
        this.router.get("".concat(this.path, "/google/redirect"), function (req, res, next) {
            oauth_service_1.oAuthService.handleGoogleCallback(req, res, next);
        });
        this.router.post("".concat(this.path, "/signup"), (0, wrapper_1.default)(this.AuthController.register.bind(this.AuthController)));
        this.router.post("".concat(this.path, "/login"), (0, wrapper_1.default)(this.AuthController.login.bind(this.AuthController)));
        this.router.post("".concat(this.path, "/verify-otp"), (0, wrapper_1.default)(this.AuthController.verifyEmail.bind(this.AuthController)));
        this.router.post("".concat(this.path, "/resend-verification"), (0, wrapper_1.default)(this.AuthController.resendEmailOTP.bind(this.AuthController)));
        this.router.post("".concat(this.path, "/forgot-password"), (0, wrapper_1.default)(this.AuthController.forgotPassword.bind(this.AuthController)));
        this.router.post("".concat(this.path, "/reset-password"), (0, wrapper_1.default)(this.AuthController.resetPassword.bind(this.AuthController)));
        this.router.post("".concat(this.path, "/refresh-token"), (0, wrapper_1.default)(this.AuthController.refreshAccessToken.bind(this.AuthController)));
        this.router.get("".concat(this.path, "/me"), auth_1.isAuthenticated, (0, wrapper_1.default)(this.AuthController.getUser.bind(this.AuthController)));
        this.router.post("".concat(this.path, "/logout"), (0, wrapper_1.default)(this.AuthController.logout.bind(this.AuthController)));
    };
    return AuthRoutes;
}());
var authRoutes = new AuthRoutes();
exports.default = authRoutes;
