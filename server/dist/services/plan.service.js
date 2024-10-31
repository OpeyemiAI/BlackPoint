"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
var error_handler_1 = require("../middlewares/error.handler");
var plans_1 = require("../models/plans");
var PlanService = /** @class */ (function () {
    function PlanService() {
    }
    PlanService.prototype.getPlans = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, plans_1.PlanModel.find()];
            });
        });
    };
    PlanService.prototype.getPlanById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var plan;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, plans_1.PlanModel.findById(id)];
                    case 1:
                        plan = _a.sent();
                        if (!plan) {
                            throw new error_handler_1.HttpError('Plan not found', 404);
                        }
                        return [2 /*return*/, plan];
                }
            });
        });
    };
    PlanService.prototype.createPlan = function (name_1, amount_1) {
        return __awaiter(this, arguments, void 0, function (name, amount, durationInMonths) {
            var plan;
            if (durationInMonths === void 0) { durationInMonths = 1; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        plan = new plans_1.PlanModel({
                            name: name,
                            amount: amount,
                            durationInMonths: durationInMonths
                        });
                        return [4 /*yield*/, plan.save()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, plan];
                }
            });
        });
    };
    PlanService.prototype.updatePlan = function (planId, newAmount, duration) {
        return __awaiter(this, void 0, void 0, function () {
            var plan;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getPlanById(planId)];
                    case 1:
                        plan = _a.sent();
                        plan.amount = newAmount;
                        if (duration) {
                            plan.durationInMonths = duration;
                        }
                        return [4 /*yield*/, plan.save()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, plan];
                }
            });
        });
    };
    return PlanService;
}());
exports.default = PlanService;
