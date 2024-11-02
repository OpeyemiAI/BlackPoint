import Joi from 'joi';

export const reportSchema = Joi.object({
  description: Joi.string().required(),
});

export const reportSchemaPartial = Joi.object({
  description: Joi.string().optional(),
});
