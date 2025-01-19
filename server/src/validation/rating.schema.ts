import Joi from 'joi';

export const ratingSchema = Joi.object({
  userId: Joi.string().required(),
  rating: Joi.number().required().min(1).max(5),
  review: Joi.string().required(),
});

export const ratingSchemaPartial = Joi.object({
  ratingId: Joi.string().required(),
  rating: Joi.number().optional().min(1).max(5),
  review: Joi.string().optional(),
});
