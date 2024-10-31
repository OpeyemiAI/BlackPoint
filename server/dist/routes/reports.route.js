"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var wrapper_1 = __importDefault(require("../utils/wrapper"));
var auth_1 = require("../middlewares/auth");
var report_controller_1 = __importDefault(require("../controllers/report.controller"));
var ReportsRoutes = /** @class */ (function () {
    function ReportsRoutes() {
        this.router = (0, express_1.Router)();
        this.reportController = new report_controller_1.default();
        this.path = '/reports';
        this.initializeRoutes();
    }
    ReportsRoutes.prototype.initializeRoutes = function () {
        // Create trade
        this.router.post("".concat(this.path, "/create"), auth_1.isAuthenticated, (0, wrapper_1.default)(this.reportController.createReport.bind(this.reportController)));
        // Get single trade by ID
        this.router.get("".concat(this.path, "/:id"), (0, wrapper_1.default)(this.reportController.getReport.bind(this.reportController)));
        // Get trades with pagination, filter, and search
        this.router.get(this.path, (0, wrapper_1.default)(this.reportController.getReports.bind(this.reportController)));
        // Update trade
        this.router.put("".concat(this.path, "/:id"), auth_1.isAuthenticated, (0, wrapper_1.default)(this.reportController.updateReport.bind(this.reportController)));
        // Delete trade
        this.router.delete("".concat(this.path, "/:id"), auth_1.isAuthenticated, (0, wrapper_1.default)(this.reportController.deleteReport.bind(this.reportController)));
    };
    return ReportsRoutes;
}());
var reportsRoutes = new ReportsRoutes();
exports.default = reportsRoutes;
