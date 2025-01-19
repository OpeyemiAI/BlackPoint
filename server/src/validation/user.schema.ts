import Joi from 'joi';

export const manageUserSchema = Joi.object({
  id: Joi.string().required(),
  action: Joi.string().required().valid('activate', 'block', 'restrict'),
});

export const contactUsSchema = Joi.object({
  fullname: Joi.string().min(3).max(100).required().label('Full name'),
  phoneNumber: Joi.string()
    .pattern(/^[0-9+() -]+$/) // Allows numbers, spaces, and basic symbols
    .min(7)
    .max(15)
    .required()
    .label('Phone number'),
  message: Joi.string().min(32).max(1000).required().label('Message'),
  email: Joi.string().email().required().label('Email'),
});
