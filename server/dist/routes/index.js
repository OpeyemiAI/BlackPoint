"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.routes = void 0;
var auth_route_1 = __importDefault(require("./auth.route"));
var trades_route_1 = __importDefault(require("./trades.route"));
var user_route_1 = __importDefault(require("./user.route"));
var payment_route_1 = __importDefault(require("./payment.route"));
exports.routes = [
    auth_route_1.default.router,
    trades_route_1.default.router,
    user_route_1.default.router,
    payment_route_1.default.router,
];
