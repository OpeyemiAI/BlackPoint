import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { addDays } from 'date-fns';
import { HttpError } from '../middlewares/error.handler';

const secretKey = process.env.JWT_SECRET;
const refreshKey = process.env.REFRESH_TOKEN_SECRET;

if (!secretKey || !refreshKey) {
  throw new Error('JWT_SECRET or REFRESH_TOKEN_SECRET is not defined in the environment variables');
}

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
  return jwt.sign(payload, secretKey, { expiresIn: expiresIn }); // Token expires in 1 hour by default
};

export const generateRefreshToken = (userId: string) => {
  const refreshToken = jwt.sign({ id: userId }, refreshKey, { expiresIn: '7d' });
  return { refreshToken, expiryDate: addDays(new Date(), 7) };
}


// Function to verify a JWT token
export const verifyToken = (token: string, refresh: boolean = false): any => {
  try {
    if (refresh) {
      return jwt.verify(token, refreshKey);
    }
    return jwt.verify(token, secretKey);
  } catch (error) {
    throw new HttpError('Invalid token', 403);
  }
};

// Function to generate 4 digit OTP code
export const generateOTP = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};
