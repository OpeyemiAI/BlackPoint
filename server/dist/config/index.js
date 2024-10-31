"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var dotenv_1 = __importDefault(require("dotenv"));
var joi_1 = __importDefault(require("joi"));
dotenv_1.default.config();
var envSchema = joi_1.default.object({
    PORT: joi_1.default.number().required(),
    MONGODB_URI: joi_1.default.string().uri().required(),
    JWT_SECRET: joi_1.default.string().required(),
    REFRESH_TOKEN_SECRET: joi_1.default.string().required(),
    FRONTEND_URL: joi_1.default.string().uri().required(),
    // Google OAuth
    GOOGLE_CLIENT_ID: joi_1.default.string().required(),
    GOOGLE_CLIENT_SECRET: joi_1.default.string().required(),
    GOOGLE_CALLBACK_URL: joi_1.default.string().uri().required(),
    // Optional: NODE_ENV and Production MongoDB URI
    NODE_ENV: joi_1.default.string().valid('development', 'production', 'test').default('development'),
    PRODUCTION_MONGODB_URI: joi_1.default.string().uri().optional(),
    // Mailing Service
    MAIL_FROM: joi_1.default.string().email().required(),
    MAIL_HOST: joi_1.default.string().required(),
    MAIL_USER: joi_1.default.string().required(),
    MAIL_PASSWORD: joi_1.default.string().required(),
    // Cookies
    PASSWORD_COOKIE_NAME: joi_1.default.string().required(),
    ACCESS_COOKIE_NAME: joi_1.default.string().required(),
    // Cloudinary
    CLOUDINARY_CLOUD_NAME: joi_1.default.string().required(),
    CLOUDINARY_API_KEY: joi_1.default.string().required(),
    CLOUDINARY_API_SECRET: joi_1.default.string().required(),
    // Paystack
    PAYSTACK_SECRET_KEY: joi_1.default.string().required(),
}).unknown();
var _a = envSchema.validate(process.env), error = _a.error, envVars = _a.value;
if (error) {
    throw new Error("Config validation error: ".concat(error.message));
}
var config = {
    port: envVars.PORT,
    mongodbUri: envVars.NODE_ENV === 'production' ? envVars.PRODUCTION_MONGODB_URI || envVars.MONGODB_URI : envVars.MONGODB_URI,
    jwtSecret: envVars.JWT_SECRET,
    refreshKey: envVars.REFRESH_TOKEN_SECRET,
    frontendUrl: envVars.FRONTEND_URL,
    // Google OAuth
    googleClientId: envVars.GOOGLE_CLIENT_ID,
    googleClientSecret: envVars.GOOGLE_CLIENT_SECRET,
    googleCallbackUrl: envVars.GOOGLE_CALLBACK_URL,
    // Environment and Database URI
    nodeEnv: envVars.NODE_ENV,
    // Mailing Service
    mailFrom: envVars.MAIL_FROM,
    mailHost: envVars.MAIL_HOST,
    mailUser: envVars.MAIL_USER,
    mailPassword: envVars.MAIL_PASSWORD,
    // Cookies
    resetCookie: envVars.PASSWORD_COOKIE_NAME,
    accessCookie: envVars.ACCESS_COOKIE_NAME,
    // Cloudinary
    cloudinaryCloudName: envVars.CLOUDINARY_CLOUD_NAME,
    cloudinaryApiKey: envVars.CLOUDINARY_API_KEY,
    cloudinaryApiSecret: envVars.CLOUDINARY_API_SECRET,
    // Paystack
    paystackSecretKey: envVars.PAYSTACK_SECRET_KEY,
};
exports.default = config;
