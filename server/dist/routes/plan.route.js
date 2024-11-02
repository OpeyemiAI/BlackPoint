"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var wrapper_1 = __importDefault(require("../utils/wrapper"));
var auth_1 = require("../middlewares/auth");
var plan_controller_1 = __importDefault(require("../controllers/plan.controller"));
var PlanRoutes = /** @class */ (function () {
    function PlanRoutes() {
        this.router = (0, express_1.Router)();
        this.planController = new plan_controller_1.default();
        this.path = '/plans';
        this.router.use(auth_1.isAuthenticated);
        this.initializeRoutes();
    }
    PlanRoutes.prototype.initializeRoutes = function () {
        // Get all plans
        this.router.get("".concat(this.path), (0, wrapper_1.default)(this.planController.getPlans.bind(this.planController)));
        // Create a plan
        this.router.post("".concat(this.path, "/create"), (0, wrapper_1.default)(this.planController.create.bind(this.planController)));
        // Get plan by ID
        this.router.get("".concat(this.path, "/:planId"), (0, wrapper_1.default)(this.planController.getPlan.bind(this.planController)));
        // Update a plan
        this.router.patch("".concat(this.path, "/:planId"), (0, wrapper_1.default)(this.planController.update.bind(this.planController)));
    };
    return PlanRoutes;
}());
var planRoutes = new PlanRoutes();
exports.default = planRoutes;
