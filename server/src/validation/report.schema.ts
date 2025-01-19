import Joi from 'joi';

export const reportSchema = Joi.object({
  description: Joi.string().required().messages({
    'string.empty': 'Description is required.',
  }),
  reportedUser: Joi.string().required().messages({
    'string.empty': 'Reported user is required.',
  }),
  // files: Joi.array()
  //   .items(
  //     Joi.string().uri().messages({
  //       'string.uri': 'Each proof must be a valid URL.',
  //     })
  //   )
  //   .required()
  //   .messages({
  //     'array.base': 'Proof must be an array of URLs.',
  //     'array.empty': 'At least one proof URL is required.',
  //   }),
});

export const reportSchemaPartial = Joi.object({
  description: Joi.string().optional(),
  status: Joi.string().valid('resolved', 'dismissed'),
});
