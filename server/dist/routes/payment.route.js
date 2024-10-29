"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var wrapper_1 = __importDefault(require("../utils/wrapper"));
var payment_controller_1 = __importDefault(require("../controllers/payment.controller"));
var auth_1 = require("../middlewares/auth");
var PaymentRoutes = /** @class */ (function () {
    function PaymentRoutes() {
        this.router = (0, express_1.Router)();
        this.paymentController = new payment_controller_1.default();
        this.path = '/payment';
        this.initializeRoutes();
    }
    PaymentRoutes.prototype.initializeRoutes = function () {
        // Initialize payment
        this.router.post("".concat(this.path, "/initialize"), auth_1.isAuthenticated, (0, wrapper_1.default)(this.paymentController.initPayment.bind(this.paymentController)));
        // Verify payment
        this.router.get("".concat(this.path, "/verify/:reference"), (0, wrapper_1.default)(this.paymentController.verifyPayment.bind(this.paymentController)));
    };
    return PaymentRoutes;
}());
var paymentRoutes = new PaymentRoutes();
exports.default = paymentRoutes;
