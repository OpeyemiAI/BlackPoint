"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var error_handler_1 = require("../middlewares/error.handler");
var BaseController = /** @class */ (function () {
    function BaseController() {
    }
    BaseController.prototype.error = function (res, message, statusCode, data) {
        var response = {
            success: false,
            message: message !== null && message !== void 0 ? message : 'error',
            data: data,
        };
        return res.status(statusCode).json(response);
    };
    BaseController.prototype.success = function (res, message, statusCode, data) {
        if (statusCode === void 0) { statusCode = 200; }
        var response = {
            success: true,
            message: message !== null && message !== void 0 ? message : 'Success',
            data: data,
        };
        return res.status(statusCode).json(response);
    };
    BaseController.prototype.validate = function (schema, data) {
        var error = schema.validate(data).error;
        if (error) {
            var errorMessage = error.details[0].message.replace(/["]/g, '');
            throw new error_handler_1.HttpError(errorMessage, 400);
        }
        return null;
    };
    return BaseController;
}());
exports.default = BaseController;
