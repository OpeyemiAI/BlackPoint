"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.currencySchemaPartial = exports.currencySchema = void 0;
var joi_1 = __importDefault(require("joi"));
exports.currencySchema = joi_1.default.object({
    name: joi_1.default.string().required(),
    symbol: joi_1.default.string().required(),
    rate: joi_1.default.number().required(),
});
exports.currencySchemaPartial = joi_1.default.object({
    name: joi_1.default.string().optional(),
    symbol: joi_1.default.string().optional(),
    active: joi_1.default.boolean().optional(),
    rate: joi_1.default.number().optional(),
});
