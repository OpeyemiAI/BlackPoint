import { NextFunction, Request, Response } from 'express';
import { HttpError } from './error.handler';
import { verifyToken } from '../utils';

export const isAuthenticated = (req: Request, res: Response, next: NextFunction) => {
  let token = req.headers.authorization?.split(' ')[1];

  if (!token && req.cookies) {
    // token = req.cookies['__bpacetkn'];
    const cookieName = process.env.ACCESS_COOKIE_NAME as string;
    token = req.cookies[cookieName];
  }

  if (!token) throw new HttpError('Unauthorized', 401);

  try {
    const payload = verifyToken(token);

    if (!req.user) req.user = {};
    (req as any).user.id = payload.id;
    (req as any).user.email = payload.email;
    next();
  } catch (error) {
    next(error);
  }
};

export const isAuthUser = (req: Request, res: Response, next: NextFunction) => {
  const cookieName = process.env.PASSWORD_COOKIE_NAME as string;
  const token = req.cookies[cookieName];

  if (!token) throw new HttpError('Unauthorized', 401);

  try {
    const payload = verifyToken(token);

    (req as any).user = {};
    (req as any).user = payload;
    // console.log((req as any).user);
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, message: 'Invalid or expired OTP code' });
  }
};
