"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var wrapper_1 = __importDefault(require("../utils/wrapper"));
var auth_1 = require("../middlewares/auth");
var currency_controller_1 = __importDefault(require("../controllers/currency.controller"));
var CurrencyRoutes = /** @class */ (function () {
    function CurrencyRoutes() {
        this.router = (0, express_1.Router)();
        this.currencyController = new currency_controller_1.default();
        this.path = '/currency';
        this.router.use(auth_1.isAuthenticated);
        this.initializeRoutes();
    }
    CurrencyRoutes.prototype.initializeRoutes = function () {
        // Get currencies with pagination, filter, and search
        this.router.get("".concat(this.path), (0, wrapper_1.default)(this.currencyController.getCurrencies.bind(this.currencyController)));
        // // Get single trade by ID
        // this.router.get(
        //   `${this.path}/trades/:id`,
        //   useWrapper(this.userController.getUserTrade.bind(this.userController))
        // );
        // // Get users with pagination, filter, and search
        // this.router.get(
        //   `${this.path}/users`,
        //   useWrapper(this.userController.getUsers.bind(this.userController))
        // );
        this.router.patch("".concat(this.path, "/:id"), (0, wrapper_1.default)(this.currencyController.updateCurrency.bind(this.currencyController)));
        // Create currency
        this.router.post("".concat(this.path, "/"), (0, wrapper_1.default)(this.currencyController.createCurrency.bind(this.currencyController)));
        // Delete currency
        this.router.delete("".concat(this.path, "/:id"), (0, wrapper_1.default)(this.currencyController.deleteCurrency.bind(this.currencyController)));
    };
    return CurrencyRoutes;
}());
var currencyRoutes = new CurrencyRoutes();
exports.default = currencyRoutes;
