"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var nodemailer_1 = __importDefault(require("nodemailer"));
var config_1 = __importDefault(require("../config"));
var mailFrom = config_1.default.mailFrom, mailHost = config_1.default.mailHost, mailPassword = config_1.default.mailPassword, mailUser = config_1.default.mailUser, frontendUrl = config_1.default.frontendUrl;
var MailService = /** @class */ (function () {
    function MailService() {
        this.mailFrom = mailFrom;
        this.frontendUrl = frontendUrl;
        this.transporter = nodemailer_1.default.createTransport({
            host: mailHost,
            port: 465,
            secure: true,
            auth: {
                user: mailUser,
                pass: mailPassword,
            },
            tls: {
                rejectUnauthorized: false,
            },
        });
    }
    Object.defineProperty(MailService.prototype, "embedLogo", {
        get: function () {
            return "https://res.cloudinary.com/dev-storage/image/upload/v1729174364/logo-main_epbl8t.png";
        },
        enumerable: false,
        configurable: true
    });
    MailService.prototype.sendEmail = function (options) {
        return __awaiter(this, void 0, void 0, function () {
            var err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.transporter.sendMail(__assign({ from: this.mailFrom }, options))];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        err_1 = _a.sent();
                        console.error('Transporter: Error sending email', err_1);
                        throw new Error('Transporter: Error sending email');
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    MailService.prototype.sendVerificationCode = function (to, name, code) {
        return __awaiter(this, void 0, void 0, function () {
            var subject, text, html;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        subject = 'Verify Your Account';
                        text = "Hi ".concat(name, ". \nWelcome to Blackpoint. Your verification code is ").concat(code, ".");
                        html = "\n      <div style=\"font-family: 'Bricolage Grotesque', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4; color: #333;\">\n        <!-- Header with logo -->\n        <div style=\"text-align: center; margin-bottom: 20px;\">\n          <img src=\"".concat(this.embedLogo, "\" alt=\"Company Logo\" style=\"max-width: 150px;\" />\n        </div>\n\n        <div style=\"background-color: #ffffff; padding: 20px; border-radius: 5px;\">\n          <h2 style=\"color: #333;\">Hi ").concat(name, ",</h2>\n          <p>Welcome to Blackpoint! Please use the following code to verify your account:</p>\n          <p style=\"font-size: 24px; font-weight: bold; color: #4CAF50;\">").concat(code, "</p>\n          <p>This code expires in 10 minutes.</p>\n        </div>\n\n        <!-- Disclaimer -->\n        <p style=\"font-size: 12px; color: #999; margin-top: 20px;\">\n          If you did not request this email, please ignore it or contact our support team at <a href=\"mailto:support@blackpoint.com\" style=\"color: #4CAF50;\">support@blackpoint.com</a>.\n        </p>\n\n        <p style=\"font-size: 12px; color: #999; text-align: center;\">\n          &copy; ").concat(new Date().getFullYear(), " Blackpoint. All rights reserved.\n        </p>\n      </div>\n    ");
                        return [4 /*yield*/, this.sendEmail({ to: to, subject: subject, text: text, html: html })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    // Method to send reset password email
    MailService.prototype.sendResetPasswordMail = function (to, name, resetLink) {
        return __awaiter(this, void 0, void 0, function () {
            var subject, text, html;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        subject = 'Reset Your Password';
                        text = "Hi ".concat(name, ", \nPlease use the following link to reset your password: ").concat(resetLink, ". The link expires in 10 minutes.");
                        html = "\n      <div style=\"font-family: 'Bricolage Grotesque', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4; color: #333;\">\n        <!-- Header with logo -->\n        <div style=\"text-align: center; margin-bottom: 20px;\">\n          <img src=\"".concat(this.embedLogo, "\" alt=\"Company Logo\" style=\"max-width: 150px;\" />\n        </div>\n\n        <div style=\"background-color: #f2f2f2; padding: 20px; border-radius: 5px;\">\n          <h2 style=\"color: #333;\">Hi ").concat(name, ",</h2>\n          <p>We received a request to reset your password. You can reset your password by clicking the button below:</p>\n          <a href=\"").concat(resetLink, "\" style=\"display: inline-block; padding: 10px 20px; background-color: #4CAF50; color: #ffffff; text-decoration: none; border-radius: 5px;\">Reset Password</a>\n          <p>If you did not request this password reset, please ignore this email or contact support.</p>\n        </div>\n\n        <!-- Disclaimer -->\n        <p style=\"font-size: 12px; color: #999; margin-top: 20px;  text-align: center;\">\n          If you have any questions or concerns, feel free to contact our support team at <a href=\"mailto:support@blackpoint.com\" style=\"color: #4CAF50;\">support@blackpoint.com</a>.\n        </p>\n\n        <p style=\"font-size: 12px; color: #999; text-align: center;\">\n          &copy; ").concat(new Date().getFullYear(), " Blackpoint. All rights reserved.\n        </p>\n      </div>\n    ");
                        return [4 /*yield*/, this.sendEmail({ to: to, subject: subject, text: text, html: html })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    return MailService;
}());
var mailService = new MailService();
exports.default = mailService;
