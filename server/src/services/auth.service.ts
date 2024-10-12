import { ObjectId } from 'mongoose';
import { IUser } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import { SubscriptionModel } from '../models/subscriptions';
import { UserModel } from '../models/users';
import {
  comparePassword,
  generateOTP,
  generateToken,
  hashPassword,
  verifyToken,
} from '../utils';

export default class AuthService {
  async getUserById(userId: string) {
    const user = await UserModel.findById(userId).populate('subscription');
    if (user) return user;
    return null;
  }

  async getUserByEmail(email: string) {
    const user = await UserModel.findOne({ email }).populate('subscription');
    if (user) return user;
    return null;
  }

  async createUser(payload: IUser) {
    const userExists = await this.getUserByEmail(payload.email);
    if (userExists) throw new Error('User already exists');

    if (payload.password) {
      const hashedPassword = await hashPassword(payload.password);
      payload.password = hashedPassword;
    }
    const currentDate = new Date();

    // const user = await UserModel.create({
    //   ...payload,
    //   subscription:
    // });
    const user = await UserModel.create(payload);

    const freeTrialSubscription = await SubscriptionModel.create({
      type: 'free-trial',
      active: true,
      startedAt: currentDate.toISOString(), // Set the start date
      endsAt: new Date(currentDate.setMonth(currentDate.getMonth() + 1)).toISOString(), // Set the end date to one month later
    });
    console.log('Free subscription created ', freeTrialSubscription);

    user.subscription = freeTrialSubscription._id as ObjectId;

    console.log('Updated user ', user);
    await user.save();
    return user;
  }

  async login(email: string, password: string) {
    const user = await this.getUserByEmail(email);
    if (!user) throw new HttpError('User not found', 404);

    if (!user.isGoogleUser) {
      const isValidPassword = await comparePassword(password, user.password!);
      if (!isValidPassword) throw new HttpError('Invalid login credentials');
    }

    // Generate token
    const token = generateToken({ id: user.id, email: user.email });

    // Update lastLoggedIn field to the current date and time
    // user.lastLoggedIn = new Date();
    await user.save();

    return { token, user: user.toJSON() };
  }
  async changePassword(userId: string, oldPassword: string, newPassword: string) {
    const user = await this.getUserById(userId);
    if (!user) throw new HttpError('User not found', 404);

    if (user.isGoogleUser) {
      throw new HttpError('Password change not allowed for Google users', 400);
    }
    const isValidPassword = await comparePassword(oldPassword, user.password!);
    if (!isValidPassword) throw new HttpError('Invalid old password', 401);

    const hashedPassword = await hashPassword(newPassword);
    await user.updateOne({ password: hashedPassword });
    return user;
  }

  async updateUser(id: string, payload: IUser) {
    const user = await this.getUserById(id);
    if (!user) throw new HttpError('User not found', 404);

    if (payload.password) {
      payload.password = await hashPassword(payload.password);
    }

    await user.updateOne(payload);
    return user;
  }

  async forgotPassword(email: string) {
    const user = await this.getUserByEmail(email);
    if (!user) throw new HttpError('User not found', 404);
    const code = generateOTP();
    const token = generateToken({ id: user.id, code }, '5m');
    const resetLink = `/${token}`;
    // // SEND PASSWORD RESET LINK TO USER MAIL
    // await mailService.sendResetPasswordMail(user.email, user.firstName, resetLink);
    return token;
  }

  async resetPassword(token: string, newPassword: string) {
    const payload = verifyToken(token);
    const user = await this.getUserById(payload.id);

    if (!user) throw new HttpError('User not found', 404);

    const hashedPassword = await hashPassword(newPassword);
    await user.updateOne({ password: hashedPassword });
  }

  async resendVerificationEmail(email: string) {
    // Fetch user by email
    // const user = await this.getUserByEmail(email);
    // if (!user) throw new ResourceNotFound('User not found');
    // // Check if the user is already verified
    // if (user.isVerified) return user;
    // // Generate a new verification token, link and send to user's email address
    // const verificationToken = generateToken({ id: user.id }, '5m');
    // const verifyLink = `${FRONTEND_URL}/verify/${verificationToken}`;
    // await mailService.sendVerificationMail(
    //   user.email,
    //   user.firstName,
    //   verifyLink
    // );
  }

  async verifyEmailToken(token: string, otp: string) {
    // Assuming user is fetched based on the token
    const payload = verifyToken(token);
    const user = await this.getUserById(payload.id);

    if (!user) throw new HttpError('User not found', 404);

    // Set the user's verification flag to true
    await user.updateOne({ isVerified: true });
    return user;
  }
  async subscribe(userId: string, subscriptionType: string) {
    // Implementation
  }
}
