"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportModel = void 0;
var mongoose_1 = require("mongoose");
var reportSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    proof: {
        type: String,
        required: false,
    },
    postedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });
exports.ReportModel = (0, mongoose_1.model)('Report', reportSchema);
