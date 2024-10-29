import Joi from 'joi';

export const subscribeSchema = Joi.object({
    planId: Joi.string().required().messages({
        'string.base': 'Plan must be a string',
        'string.empty': 'Plan is required',
    })
});
