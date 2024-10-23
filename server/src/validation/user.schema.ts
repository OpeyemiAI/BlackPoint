import Joi from 'joi';

export const manageUserSchema = Joi.object({
  id: Joi.string().required(),
  action: Joi.string().required().valid('activate', 'block', 'restrict'),
});
