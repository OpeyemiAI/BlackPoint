import Joi from 'joi';

export const tradeSchema = Joi.object({
  title: Joi.string()
    .required()
    .messages({
      'string.base': 'Title must be a string',
      'string.empty': 'Title is required',
    })
    .optional(),
  description: Joi.string().required().messages({
    'string.base': 'Description must be a string',
    'string.empty': 'Description is required',
  }),
  status: Joi.string()
    .valid('draft', 'published', 'expired')
    .default('draft')
    .messages({
      'any.only': 'Status must be one of [draft, published, expired]',
    })
    .optional(),
  rate: Joi.string().required().messages({
    'string.base': 'Rate must be a string',
    'string.empty': 'Rate is required',
  }),
  paymentMode: Joi.string().required().messages({
    'string.base': 'Payment Mode must be a string',
    'string.empty': 'Payment Mode is required',
  }),
  currency: Joi.string().required().messages({
    'string.base': 'Currency must be a string',
    'string.empty': 'Currency is required',
  }),
});
