import Joi from 'joi';

export const planSchema = Joi.object({
    name: Joi.string().required().messages({
        'string.base': 'Plan name must be a string',
        'string.empty': 'Plan name is required',
    }),
    amount: Joi.number().min(10000).required(),
    durationInMonths: Joi.number().min(1).max(12).optional(),
});

export const updatePlanSchema = Joi.object({
    amount: Joi.number().min(10000).required(),
    durationInMonths: Joi.number().min(1).max(12).optional(),
});
