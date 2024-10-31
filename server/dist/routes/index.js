"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.routes = void 0;
var auth_route_1 = __importDefault(require("./auth.route"));
var trades_route_1 = __importDefault(require("./trades.route"));
var user_route_1 = __importDefault(require("./user.route"));
var subscription_route_1 = __importDefault(require("./subscription.route"));
var plan_route_1 = __importDefault(require("./plan.route"));
var message_route_1 = __importDefault(require("./message.route"));
var currency_route_1 = __importDefault(require("./currency.route"));
var reports_route_1 = __importDefault(require("./reports.route"));
var payment_route_1 = __importDefault(require("./payment.route"));
exports.routes = [
    auth_route_1.default.router,
    trades_route_1.default.router,
    user_route_1.default.router,
    subscription_route_1.default.router,
    plan_route_1.default.router,
    payment_route_1.default.router,
    message_route_1.default.router,
    currency_route_1.default.router,
    reports_route_1.default.router,
];
