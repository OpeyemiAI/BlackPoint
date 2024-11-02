"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.subscribeSchema = void 0;
var joi_1 = __importDefault(require("joi"));
exports.subscribeSchema = joi_1.default.object({
    planId: joi_1.default.string().required().messages({
        'string.base': 'Plan must be a string',
        'string.empty': 'Plan is required',
    })
});
