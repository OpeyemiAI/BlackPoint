import Joi from 'joi';

export const reportSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
});

export const reportSchemaPartial = Joi.object({
  title: Joi.string().optional(),
  description: Joi.string().optional(),
});
