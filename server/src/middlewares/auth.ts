import { NextFunction, Request, Response } from 'express';
import { HttpError } from './error.handler';
import { verifyToken } from '../utils';
import config from '../config';
import { UserModel } from '../models/users';

export const isAuthenticated = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    let token = req.headers.authorization?.split(' ')[1];

    if (!token && req.cookies) {
      token = req.cookies[config.accessCookie];
    }

    if (!token) throw new HttpError('Unauthorized', 401);

    const payload = verifyToken(token);

    if (!req.user) req.user = {};
    (req as any).user.id = payload.id;
    (req as any).user.email = payload.email;
    // console.log('Authenticated');
    next();
  } catch (error) {
    next(error);
  }
};

export const checkRestriction = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const user = await UserModel.findOne({ email: (req as any).user.email as string });
  if (!user) {
    return next(new Error('User does not exist.'));
  }

  if (user.status.toLowerCase() === 'restricted') {
    return next(
      new HttpError('You are currently restricted, please contact an admin.', 400)
    );
  }

  return next();
};

export const isAuthUser = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies[config.resetCookie];

    if (!token) throw new HttpError('Unauthorized', 401);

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

export const isAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = (req as any).user;
    if (!user) throw new HttpError('Unauthorized', 401);
    const fetchedUser = await UserModel.findById(user.id);
    if (!fetchedUser || !fetchedUser.isAdmin) throw new HttpError('Forbidden', 403);
    next();
  } catch (error) {
    next(error);
  }
};
