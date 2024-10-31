"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var wrapper_1 = __importDefault(require("../utils/wrapper"));
var auth_1 = require("../middlewares/auth");
var subscription_controller_1 = __importDefault(require("../controllers/subscription.controller"));
var SubscriptionRoutes = /** @class */ (function () {
    function SubscriptionRoutes() {
        this.router = (0, express_1.Router)();
        this.subscriptionController = new subscription_controller_1.default();
        this.path = '/subscriptions';
        this.router.use(auth_1.isAuthenticated);
        this.initializeRoutes();
    }
    SubscriptionRoutes.prototype.initializeRoutes = function () {
        // Initiate subscription payment
        this.router.post("".concat(this.path, "/subscribe"), (0, wrapper_1.default)(this.subscriptionController.subscribe.bind(this.subscriptionController)));
        // Verify subscription and create subscription record
        this.router.get("".concat(this.path, "/verify/:reference"), (0, wrapper_1.default)(this.subscriptionController.verifySubscription.bind(this.subscriptionController)));
    };
    return SubscriptionRoutes;
}());
var subscriptionRoutes = new SubscriptionRoutes();
exports.default = subscriptionRoutes;
