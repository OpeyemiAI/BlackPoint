"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.otpSchema = exports.updatedUserSchema = exports.emailSchema = exports.changePasswordSchema = exports.loginSchema = exports.signupSchema = void 0;
var joi_1 = __importDefault(require("joi"));
exports.signupSchema = joi_1.default.object({
    firstName: joi_1.default.string().min(3).required(),
    lastName: joi_1.default.string().min(3).required(),
    email: joi_1.default.string().email().required(),
    password: joi_1.default.string().min(6).required(),
});
exports.loginSchema = joi_1.default.object({
    email: joi_1.default.string().email().required(),
    password: joi_1.default.string().min(6).required(),
});
exports.changePasswordSchema = joi_1.default.object({
    oldPassword: joi_1.default.string().min(6).required(),
    newPassword: joi_1.default.string().min(6).required(),
});
exports.emailSchema = joi_1.default.object({
    email: joi_1.default.string().email().required(),
});
exports.updatedUserSchema = joi_1.default.object({
    firstName: joi_1.default.string().min(3).optional(),
    lastName: joi_1.default.string().min(3).optional(),
    email: joi_1.default.string().email().optional(),
    phoneNumber: joi_1.default.string().min(11).optional(),
});
exports.otpSchema = joi_1.default.object({
    email: joi_1.default.string().email().required(),
    otp: joi_1.default.string().length(4).required(),
});
