"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var wrapper_1 = __importDefault(require("../utils/wrapper"));
var auth_1 = require("../middlewares/auth");
var payment_controller_1 = __importDefault(require("../controllers/payment.controller"));
var PaymentRoutes = /** @class */ (function () {
    function PaymentRoutes() {
        this.router = (0, express_1.Router)();
        this.paymentController = new payment_controller_1.default();
        this.path = '/payments';
        this.router.use(auth_1.isAuthenticated);
        this.initializeRoutes();
    }
    PaymentRoutes.prototype.initializeRoutes = function () {
        // Get all payments
        this.router.get("".concat(this.path), (0, wrapper_1.default)(this.paymentController.getPayments.bind(this.paymentController)));
    };
    return PaymentRoutes;
}());
var paymentRoutes = new PaymentRoutes();
exports.default = paymentRoutes;
