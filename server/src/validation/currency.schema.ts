import Joi from 'joi';

export const currencySchema = Joi.object({
  name: Joi.string().required(),
  symbol: Joi.string().required(),
  rate: Joi.number().required(),
});

export const currencySchemaPartial = Joi.object({
  name: Joi.string().optional(),
  symbol: Joi.string().optional(),
  active: Joi.boolean().optional(),
  rate: Joi.number().optional(),
});
