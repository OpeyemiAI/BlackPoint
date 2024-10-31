"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.HttpError = void 0;
var config_1 = __importDefault(require("../config"));
// export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
//   const statusCode = err.code || 500;
//   const errorMessage = err.message || 'Internal Server Error';
//   return res
//     .status(statusCode)
//     .json({ success: false, message: errorMessage, stack: err.error.stack });
// }
var HttpError = /** @class */ (function (_super) {
    __extends(HttpError, _super);
    function HttpError(message, statusCode) {
        if (statusCode === void 0) { statusCode = 500; }
        var _this = _super.call(this, message) || this;
        _this.name = _this.constructor.name;
        _this.status = statusCode;
        _this.success = false;
        return _this;
    }
    return HttpError;
}(Error));
exports.HttpError = HttpError;
var errorHandler = function (err, req, res, next) {
    // if the environment is not production, then log the error stack
    if (config_1.default.nodeEnv !== 'production') {
        console.log(err.stack);
    }
    var status = err.status || 500;
    var success = err.success || false;
    var message = err.message || 'Internal Server Error';
    var cleanedMessage = message.replace(/"/g, '');
    res.status(status).json({
        success: success,
        message: cleanedMessage,
    });
};
exports.errorHandler = errorHandler;
