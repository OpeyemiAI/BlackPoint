import Joi from 'joi';

export const tradeSchema = Joi.object({
  title: Joi.string().required().messages({
    'string.base': 'Title must be a string',
    'string.empty': 'Title is required',
  }),
  description: Joi.string().required().messages({
    'string.base': 'Description must be a string',
    'string.empty': 'Description is required',
  }),
  trade_currency: Joi.string().required().messages({
    'string.base': 'Trade currency must be a string',
    'string.empty': 'Trade currency is required',
  }),
  status: Joi.string()
    .valid('draft', 'published', 'expired')
    .default('draft')
    .messages({
      'any.only': 'Status must be one of [draft, published, expired]',
    })
    .optional(),
  minRate: Joi.string().required().messages({
    'string.empty': 'Minimum rate is required',
  }),
  maxRate: Joi.string().required().messages({
    'string.empty': 'Maximum rate is required',
  }),
  paymentFrom: Joi.string().required().messages({
    'string.empty': 'Payment from is required',
    'string.base': 'paymentFrom must be a string',
  }),
  paymentMode: Joi.string().required().messages({
    'string.empty': 'Payment Mode is required',
    'string.base': 'Payment mode must be a string',
  }),
  currencysell: Joi.string().required().messages({
    'string.base': 'Currency must be a string',
    'string.empty': 'Currencysell is required',
  }),
  currencybuy: Joi.string().required().messages({
    'string.base': 'Currency must be a string',
    'string.empty': 'Currencybuy is required',
  }),
});
