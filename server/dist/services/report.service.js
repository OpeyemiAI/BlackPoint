"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var error_handler_1 = require("../middlewares/error.handler");
var reports_1 = require("../models/reports");
var cloudinary_service_1 = __importDefault(require("./cloudinary.service"));
var ReportService = /** @class */ (function () {
    function ReportService() {
    }
    ReportService.prototype.getReportById = function (reportId) {
        return __awaiter(this, void 0, void 0, function () {
            var report;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, reports_1.ReportModel.findById(reportId)];
                    case 1:
                        report = _a.sent();
                        if (report)
                            return [2 /*return*/, report];
                        return [2 /*return*/, null];
                }
            });
        });
    };
    ReportService.prototype.getReports = function () {
        return __awaiter(this, arguments, void 0, function (search, page, limit) {
            var filter, reports, count;
            if (search === void 0) { search = ''; }
            if (page === void 0) { page = 1; }
            if (limit === void 0) { limit = 10; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        filter = {};
                        if (search) {
                            filter = __assign(__assign({}, filter), { $or: [
                                    { title: { $regex: search, $options: 'i' } },
                                    { description: { $regex: search, $options: 'i' } },
                                ] });
                        }
                        return [4 /*yield*/, reports_1.ReportModel.find(filter)
                                .populate('postedBy')
                                .skip((page - 1) * limit)
                                .limit(limit)
                                .exec()];
                    case 1:
                        reports = _a.sent();
                        return [4 /*yield*/, reports_1.ReportModel.countDocuments(filter)];
                    case 2:
                        count = _a.sent();
                        return [2 /*return*/, {
                                reports: reports,
                                total: count,
                                page: page,
                                pages: Math.ceil(count / limit),
                            }];
                }
            });
        });
    };
    ReportService.prototype.createReport = function (userId, payload) {
        return __awaiter(this, void 0, void 0, function () {
            var report, _a, _b, _c, _d;
            var _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        _b = (_a = reports_1.ReportModel).create;
                        _c = [__assign({}, payload)];
                        _e = {};
                        if (!payload.proof) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.uploadReport(userId, payload.proof)];
                    case 1:
                        _d = _f.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        _d = undefined;
                        _f.label = 3;
                    case 3: return [4 /*yield*/, _b.apply(_a, [__assign.apply(void 0, _c.concat([(_e.proof = _d, _e.postedBy = userId, _e)]))])];
                    case 4:
                        report = _f.sent();
                        return [2 /*return*/, report];
                }
            });
        });
    };
    ReportService.prototype.uploadReport = function (userId, file) {
        return __awaiter(this, void 0, void 0, function () {
            var b64, imageFileBuffer, uploadedImage;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!file) {
                            throw new error_handler_1.HttpError('Image file can not be empty', 400);
                        }
                        b64 = Buffer.from(file.buffer).toString('base64');
                        imageFileBuffer = 'data:' + file.mimetype + ';base64,' + b64;
                        return [4 /*yield*/, cloudinary_service_1.default.uploadImage(imageFileBuffer, userId)];
                    case 1:
                        uploadedImage = _a.sent();
                        return [2 /*return*/, uploadedImage];
                }
            });
        });
    };
    ReportService.prototype.updateReport = function (reportId, payload) {
        return __awaiter(this, void 0, void 0, function () {
            var report;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getReportById(reportId)];
                    case 1:
                        report = _a.sent();
                        if (!report)
                            throw new error_handler_1.HttpError('Report not found', 404);
                        return [4 /*yield*/, report.updateOne(payload)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, report];
                }
            });
        });
    };
    ReportService.prototype.deleteReport = function (reportId) {
        return __awaiter(this, void 0, void 0, function () {
            var report;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, reports_1.ReportModel.findByIdAndDelete(reportId)];
                    case 1:
                        report = _a.sent();
                        if (!report)
                            throw new error_handler_1.HttpError('Report not found', 404);
                        return [2 /*return*/, report];
                }
            });
        });
    };
    return ReportService;
}());
exports.default = ReportService;
