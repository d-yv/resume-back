import { Joi, celebrate, Segments } from 'celebrate';
// import { objectIdValidatorSchema } from './idValidation.js';

export const userContactsSchema = celebrate({
  [Segments.BODY]: Joi.object()
    .keys({
      // userId: Joi.string().custom(objectIdValidatorSchema).required(),

      phone: Joi.string()
        .pattern(/^\+?[0-9]{7,15}$/)
        .required(),

      email: Joi.string().email().optional(),

      telegram: Joi.string().optional(),

      whatsapp: Joi.string().optional(),

      linkedin: Joi.string()
        .uri()
        .pattern(/^https:\/\/(www\.)?linkedin\.com\/.*$/)
        .optional(),

      github: Joi.string()
        .uri()
        .pattern(/^https:\/\/(www\.)?github\.com\/[A-Za-z0-9_-]+$/)
        .optional(),

      city: Joi.string().trim().required(),
      country: Joi.string().trim().required(),
    })
    .min(1),
});
