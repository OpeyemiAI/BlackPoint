import dotenv from 'dotenv';
import Joi from 'joi';

dotenv.config();

const envSchema = Joi.object({
  PORT: Joi.number().required(),
  MONGODB_URI: Joi.string()
    .custom((value) => value.replace(/\s+/g, ''))
    .custom((value, helpers) => {
      if (!/^mongodb(?:\+srv)?:\/\/\S+$/.test(value)) {
        return helpers.error('string.uri');
      }
      return value;
    })
    .required(),
  // Replit provides SESSION_SECRET by default; use it for local setup unless
  // the deployment supplies dedicated token secrets.
  JWT_SECRET: Joi.string().default(process.env.SESSION_SECRET),
  REFRESH_TOKEN_SECRET: Joi.string().default(process.env.SESSION_SECRET),
  FRONTEND_URL: Joi.string().uri().required(),
  PLAN_ID: Joi.string().required(),

  // Google OAuth
  GOOGLE_CLIENT_ID: Joi.string().required(),
  GOOGLE_CLIENT_SECRET: Joi.string().required(),
  GOOGLE_CALLBACK_URL: Joi.string().uri().required(),

  // Optional: NODE_ENV and Production MongoDB URI
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PRODUCTION_MONGODB_URI: Joi.string().uri().optional(),

  // Mailing Service
  MAIL_FROM: Joi.string().required(),
  MAIL_HOST: Joi.string().required(),
  MAIL_USER: Joi.string().required(),
  MAIL_PASSWORD: Joi.string().required(),

  // Cookies
  PASSWORD_COOKIE_NAME: Joi.string().required(),
  ACCESS_COOKIE_NAME: Joi.string().required(),

  // Cloudinary
  CLOUDINARY_CLOUD_NAME: Joi.string().required(),
  CLOUDINARY_API_KEY: Joi.string().required(),
  CLOUDINARY_API_SECRET: Joi.string().required(),

  // Paystack
  PAYSTACK_SECRET_KEY: Joi.string().required(),
  NOWPAYMENT_BASE_URL: Joi.string().required(),
  NOWPAYMENT_IPN_CALLBACK_URL: Joi.string().required(),
}).unknown();

const { error, value: envVars } = envSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

const config = {
  port: envVars.PORT,
  frontend_base_url: envVars.FRONTEND_URL,
  mongodbUri:
    envVars.NODE_ENV === 'production'
      ? envVars.PRODUCTION_MONGODB_URI || envVars.MONGODB_URI
      : envVars.MONGODB_URI,
  jwtSecret: envVars.JWT_SECRET,
  refreshKey: envVars.REFRESH_TOKEN_SECRET,
  frontendUrl: envVars.FRONTEND_URL,
  PLAN_ID: envVars.PLAN_ID,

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
  nowPaymentApiSecret: envVars.NOWPAYMENT_API_KEY,

  nowPaymentBaseURL: envVars.NOWPAYMENT_BASE_URL,
  nowPaymentIpnCallbackURL: envVars.NOWPAYMENT_IPN_CALLBACK_URL,
};

export default config;
