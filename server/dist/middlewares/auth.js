"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAuthUser = exports.isAuthenticated = void 0;
var error_handler_1 = require("./error.handler");
var utils_1 = require("../utils");
var config_1 = __importDefault(require("../config"));
var isAuthenticated = function (req, res, next) {
    var _a;
    var token = (_a = req.headers.authorization) === null || _a === void 0 ? void 0 : _a.split(' ')[1];
    if (!token && req.cookies) {
        // token = req.cookies['__bpacetkn'];
        token = req.cookies[config_1.default.accessCookie];
    }
    if (!token)
        throw new error_handler_1.HttpError('Unauthorized', 401);
    try {
        var payload = (0, utils_1.verifyToken)(token);
        if (!req.user)
            req.user = {};
        req.user.id = payload.id;
        req.user.email = payload.email;
        next();
    }
    catch (error) {
        next(error);
    }
};
exports.isAuthenticated = isAuthenticated;
var isAuthUser = function (req, res, next) {
    var token = req.cookies[config_1.default.resetCookie];
    if (!token)
        throw new error_handler_1.HttpError('Unauthorized', 401);
    try {
        var payload = (0, utils_1.verifyToken)(token);
        req.user = {};
        req.user = payload;
        // console.log((req as any).user);
        next();
    }
    catch (error) {
        return res
            .status(401)
            .json({ success: false, message: 'Invalid or expired OTP code' });
    }
};
exports.isAuthUser = isAuthUser;
