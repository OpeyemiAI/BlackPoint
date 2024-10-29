"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var wrapper_1 = __importDefault(require("../utils/wrapper"));
var user_controller_1 = __importDefault(require("../controllers/user.controller"));
var auth_1 = require("../middlewares/auth");
var multer_1 = __importDefault(require("multer"));
var upload = (0, multer_1.default)({ storage: multer_1.default.memoryStorage() });
var UserRoutes = /** @class */ (function () {
    function UserRoutes() {
        this.router = (0, express_1.Router)();
        this.userController = new user_controller_1.default();
        this.path = '/user';
        this.router.use(auth_1.isAuthenticated);
        this.initializeRoutes();
    }
    UserRoutes.prototype.initializeRoutes = function () {
        // Get user trades with pagination, filter, and search
        this.router.get("".concat(this.path, "/trades"), (0, wrapper_1.default)(this.userController.getUserTrades.bind(this.userController)));
        // Get single trade by ID
        this.router.get("".concat(this.path, "/trades/:id"), (0, wrapper_1.default)(this.userController.getUserTrade.bind(this.userController)));
        // Get users with pagination, filter, and search
        this.router.get("".concat(this.path, "/users"), (0, wrapper_1.default)(this.userController.getUsers.bind(this.userController)));
        this.router.delete("".concat(this.path, "/users/:id"), (0, wrapper_1.default)(this.userController.deleteUser.bind(this.userController)));
        this.router.patch("".concat(this.path, "/manage"), (0, wrapper_1.default)(this.userController.manageUser.bind(this.userController)));
        // Update trade
        this.router.post("".concat(this.path, "/trades/:id/publish"), (0, wrapper_1.default)(this.userController.publishTrade.bind(this.userController)));
        // Delete trade
        this.router.delete("".concat(this.path, "/trades/:id"), (0, wrapper_1.default)(this.userController.deleteTrade.bind(this.userController)));
        // Change password
        this.router.patch("".concat(this.path, "/change-password"), (0, wrapper_1.default)(this.userController.changePassword.bind(this.userController)));
        // Update user info
        this.router.patch("".concat(this.path, "/update"), (0, wrapper_1.default)(this.userController.updateUserInfo.bind(this.userController)));
        // Upload user profile picture
        this.router.put("".concat(this.path, "/update-picture"), upload.single('profilePicture'), (0, wrapper_1.default)(this.userController.uploadPicture.bind(this.userController)));
        // Get User Notifications
        this.router.get("".concat(this.path, "/notifications"), (0, wrapper_1.default)(this.userController.getUserNotifications.bind(this.userController)));
        // Mark notification as read
        this.router.patch("".concat(this.path, "/notifications/:id"), (0, wrapper_1.default)(this.userController.markNotificationAsRead.bind(this.userController)));
    };
    return UserRoutes;
}());
var userRoutes = new UserRoutes();
exports.default = userRoutes;
