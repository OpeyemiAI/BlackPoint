"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var wrapper_1 = __importDefault(require("../utils/wrapper"));
var trade_controller_1 = __importDefault(require("../controllers/trade.controller"));
var auth_1 = require("../middlewares/auth");
var TradesRoutes = /** @class */ (function () {
    function TradesRoutes() {
        this.router = (0, express_1.Router)();
        this.tradeController = new trade_controller_1.default();
        this.path = '/trades';
        this.initializeRoutes();
    }
    TradesRoutes.prototype.initializeRoutes = function () {
        // Create trade
        this.router.post("".concat(this.path, "/create"), auth_1.isAuthenticated, (0, wrapper_1.default)(this.tradeController.createTrade.bind(this.tradeController)));
        // Get single trade by ID
        this.router.get("".concat(this.path, "/:id"), (0, wrapper_1.default)(this.tradeController.getTrade.bind(this.tradeController)));
        // Get trades with pagination, filter, and search
        this.router.get(this.path, (0, wrapper_1.default)(this.tradeController.getTrades.bind(this.tradeController)));
        // Update trade
        this.router.put("".concat(this.path, "/:id"), auth_1.isAuthenticated, (0, wrapper_1.default)(this.tradeController.updateTrade.bind(this.tradeController)));
        // Delete trade
        this.router.delete("".concat(this.path, "/:id"), auth_1.isAuthenticated, (0, wrapper_1.default)(this.tradeController.deleteTrade.bind(this.tradeController)));
        this.router.delete("".concat(this.path, "/admin/:id"), auth_1.isAuthenticated, (0, wrapper_1.default)(this.tradeController.deleteTradeAdmin.bind(this.tradeController)));
    };
    return TradesRoutes;
}());
var tradesRoutes = new TradesRoutes();
exports.default = tradesRoutes;
