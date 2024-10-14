import { NextFunction, Request, Response } from 'express';
import { HttpError } from './error.handler';
import { verifyToken } from '../utils';

const isAuthenticated = (req: Request, res: Response, next: NextFunction) => {
  let token = req.headers.authorization?.split(' ')[1];

  if (!token && req.cookies) {
    token = req.cookies['SESSION'];
  }

  if (!token) throw new HttpError('You are not authorized', 401);

  try {
    const payload = verifyToken(token);
    if (!req.user) req.user = {};
    (req as any).user.id = payload.id;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = isAuthenticated;
