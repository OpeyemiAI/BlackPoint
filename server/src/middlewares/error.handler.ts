import { Request, Response, NextFunction } from 'express';
import config from '../config';

// export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
//   const statusCode = err.code || 500;
//   const errorMessage = err.message || 'Internal Server Error';

//   return res
//     .status(statusCode)
//     .json({ success: false, message: errorMessage, stack: err.error.stack });
// }

export class HttpError extends Error {
  status: number;
  success: boolean;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.name = this.constructor.name;
    this.status = statusCode;
    this.success = false;
  }
}

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // if the environment is not production, then log the error stack
  if (config.nodeEnv !== 'production') {
    console.log(err.stack);
  }
  console.log(err); //! temp, For testing

  const status = err.status || 500;
  const success = err.success || false;
  const message = err.message || 'Internal Server Error';

  const cleanedMessage = message.replace(/"/g, '');
  res.status(status).json({
    success,
    message: cleanedMessage,
  });
};
