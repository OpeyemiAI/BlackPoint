import { Response } from 'express';
import Joi from 'joi';
import { HttpError } from '../middlewares/error.handler';

export default class BaseController {
  protected error(res: Response, message: any, statusCode: number, data?: any) {
    const response = {
      success: false,
      message: message ?? 'error',
      data,
    };
    return res.status(statusCode).json(response);
  }

  protected success(res: Response, message: string, statusCode: number = 200, data?: any) {
    const response = {
      success: true,
      message: message ?? 'Success',
      data,
    };
    return res.status(statusCode).json(response);
  }

  protected validate(schema: Joi.Schema, data: any) {
    const { error } = schema.validate(data);

    if (error) {
      const errorMessage = error.details[0].message.replace(/["]/g, '');
      throw new HttpError(errorMessage, 400);
    }
    return null;
  }
}
