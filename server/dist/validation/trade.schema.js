"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.tradeSchema = void 0;
var joi_1 = __importDefault(require("joi"));
exports.tradeSchema = joi_1.default.object({
    title: joi_1.default.string().required().messages({
        'string.base': 'Title must be a string',
        'string.empty': 'Title is required',
    }),
    description: joi_1.default.string().required().messages({
        'string.base': 'Description must be a string',
        'string.empty': 'Description is required',
    }),
    status: joi_1.default.string()
        .valid('draft', 'published', 'expired')
        .default('draft')
        .messages({
        'any.only': 'Status must be one of [draft, published, expired]',
    })
        .optional(),
    rate: joi_1.default.string().required().messages({
        'string.base': 'Rate must be a string',
        'string.empty': 'Rate is required',
    }),
    paymentMode: joi_1.default.string().required().messages({
        'string.base': 'Payment Mode must be a string',
        'string.empty': 'Payment Mode is required',
    }),
    currency: joi_1.default.string().required().messages({
        'string.base': 'Currency must be a string',
        'string.empty': 'Currency is required',
    }),
});
