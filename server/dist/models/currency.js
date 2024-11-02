"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrencyModel = void 0;
var mongoose_1 = require("mongoose");
var currencySchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    symbol: { type: String, required: true },
    active: { type: Boolean, default: true },
    rate: { type: Number, required: true },
});
exports.CurrencyModel = (0, mongoose_1.model)('Currency', currencySchema);
