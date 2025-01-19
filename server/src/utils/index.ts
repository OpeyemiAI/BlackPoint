import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { addDays } from 'date-fns';
import { HttpError } from '../middlewares/error.handler';
import config from '../config';
import { ActivityModel } from '../models/activities';

//Function to generate a random id
export const generateId = (length: number = 5): string => {
  const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let randomString = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    randomString += characters[randomIndex];
  }

  return randomString;
};

// Function to hash a password using bcrypt
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10; // Number of salt rounds
  return await bcrypt.hash(password, saltRounds);
};

// Function to compare a password with its hash using bcrypt
export const comparePassword = async (
  password: string,
  hash: string
): Promise<boolean> => {
  return await bcrypt.compare(password, hash);
};

// Function to generate a JWT token
export const generateToken = (payload: object, expiresIn: string = '1hr'): string => {
  return jwt.sign(payload, config.jwtSecret, { expiresIn: expiresIn }); // Token expires in 1 hour by default
};

export const generateRefreshToken = (userId: string) => {
  const refreshToken = jwt.sign({ id: userId }, config.refreshKey, { expiresIn: '7d' });
  return { refreshToken, expiryDate: addDays(new Date(), 7) };
};

// Function to verify a JWT token
export const verifyToken = (token: string, refresh: boolean = false): any => {
  try {
    if (refresh) {
      return jwt.verify(token, config.refreshKey);
    }
    return jwt.verify(token, config.jwtSecret);
  } catch (error) {
    throw new HttpError('Invalid token', 401);
  }
};

// Function to generate 4 digit OTP code
export const generateOTP = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

export const createActivity = async ({
  type,
  title,
  description,
  userId,
}: {
  type: 'INFO' | 'REPORT';
  description: String;
  title: String;
  userId?: String;
}) => {
  try {
    const newActivity = await ActivityModel.create({
      type,
      title,
      description,
      user: userId && userId,
    });

    return newActivity;
  } catch (error) {
    console.log('Error trying to create activity...');
  }
};
