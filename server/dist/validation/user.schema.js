"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.manageUserSchema = void 0;
var joi_1 = __importDefault(require("joi"));
exports.manageUserSchema = joi_1.default.object({
    id: joi_1.default.string().required(),
    action: joi_1.default.string().required().valid('activate', 'block', 'restrict'),
});
