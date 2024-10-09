// import { body } from 'express-validator';

// // USER/AUTH SCHEMAS

// // const userIdSchema = Joi.object({
// //   id: Joi.string().uuid().required(),
// // });

// // const userSchema = Joi.object({
// //   firstName: Joi.string().min(2),
// //   lastName: Joi.string().min(2),
// //   email: Joi.string().email().required(),
// //   profilePicture: Joi.string(),
// // });

// export const userSignupSchema = [
//   body('name')
//     .isString()
//     .isLength({ min: 2 })
//     .withMessage('Name must be at least 2 characters long'),
//   body('email').isEmail().withMessage('Email is invalid'),
//   body('password')
//     .isLength({ min: 6 })
//     .withMessage('Password must be at least 6 characters long'),
// ];

// // const loginSchema = Joi.object({
// //   email: Joi.string().email().required(),
// //   password: Joi.string().min(6).required(),
// // });

// // // This schema also ensures that old password !== new password
// // const changePasswordSchema = Joi.object({
// //   oldPassword: Joi.string().min(6).required(),
// //   newPassword: Joi.string().min(6).required().invalid(Joi.ref('oldPassword')).messages({
// //     'any.invalid': 'The new password must be different from the old password.',
// //   }),
// // });

// // const emailSchema = Joi.object({
// //   email: Joi.string().email().required(),
// // });

// // const resetPasswordSchema = Joi.object({
// //   token: Joi.string().required(),
// //   newPassword: Joi.string().min(6).required(),
// // });

// // module.exports = {
// //   loginSchema,
// //   changePasswordSchema,
// //   emailSchema,
// //   resetPasswordSchema,
// //   userIdSchema,
// //   userSchema,
// // };
