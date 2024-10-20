"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanModel = void 0;
var mongoose_1 = require("mongoose");
var planSchema = new mongoose_1.Schema({
    name: { type: String, required: true, unique: true },
    amount: { type: Number, required: true },
    durationInMonths: { type: Number, required: true }
}, { timestamps: true });
exports.PlanModel = (0, mongoose_1.model)('Plan', planSchema);
