"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
// import useWrapper from '../utils/wrapper';
var admin_controller_1 = __importDefault(require("../controllers/admin.controller"));
var auth_1 = require("../middlewares/auth");
var AdminRoutes = /** @class */ (function () {
    function AdminRoutes() {
        this.router = (0, express_1.Router)();
        this.AdminController = new admin_controller_1.default();
        this.path = '/admin';
        this.router.use(auth_1.isAuthenticated);
        this.initializeRoutes();
    }
    AdminRoutes.prototype.initializeRoutes = function () {
        // this.router.get(`${this.path}/users`, this.AdminController.getUsers);
        // this.router.get(`${this.path}/users/:id`, this.AdminController.getUserById);
        // this.router.put(`${this.path}/users/:id`, this.AdminController.updateUser);
        // this.router.delete(`${this.path}/users/:id`, this.AdminController
    };
    return AdminRoutes;
}());
var adminRoutes = new AdminRoutes();
exports.default = adminRoutes;
