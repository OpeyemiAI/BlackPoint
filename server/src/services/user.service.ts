import { IUser } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import { UserModel } from '../models/users';
import { comparePassword, generateToken, hashPassword } from '../utils';

export default class AuthService {
  async getUserById(userId: string) {
    const user = await UserModel.findById(userId);
    if (user) return user;
    return null;
  }

  async getUserByEmail(email: string) {
    const user = await UserModel.findOne({ email });
    if (user) return user;
    return null;
  }

  async createUser(payload: IUser) {
    const userExists = await UserModel.findOne({ email: payload.email });
    if (userExists) throw new Error('User already exists');

    const hashedPassword = await hashPassword(payload.password!);

    // Create a free trial subscription for the new user
    const currentDate = new Date();

    const user = await UserModel.create({
      ...payload,
      password: hashedPassword,
      subscription: {
        type: 'free-trial',
        active: true,
        startedAt: currentDate.toISOString(), // Set the start date
        endsAt: new Date(currentDate.setMonth(currentDate.getMonth() + 1)).toISOString(), // Set the end date to one month later
      },
    });
    console.log('User is ', user);
    // user.subscription = freeTrialSubscription;
    // await user.save();
    return user;
  }

  async updateUser(user: IUser) {
    // Implementation
  }

  async deleteUser(userId: string) {
    // Implementation
  }

  async login(email: string, password: string) {
    console.log('Info ', email, password);
    const user = await this.getUserByEmail(email);
    console.log('The user is ', user);
    if (!user) throw new HttpError('User not found', 404);

    if (!user.password) throw new HttpError('Oauth User', 400);

    const isValidPassword = await comparePassword(password, user.password);
    if (!isValidPassword) throw new HttpError('Invalid login credentials');

    // Generate token
    const token = generateToken({ id: user.id, email: user.email });

    // Update lastLoggedIn field to the current date and time
    // user.lastLoggedIn = new Date();
    await user.save();

    return { token, user: user.toJSON() };
  }

  async logout(userId: string) {
    // Implementation
  }

  async forgotPassword(email: string) {
    // Implementation
  }

  async resetPassword(userId: string, password: string) {
    // Implementation
  }

  async changePassword(userId: string, oldPassword: string, newPassword: string) {
    // Implementation
  }

  async verifyEmail(userId: string) {
    // Implementation
  }

  async resendVerificationEmail(email: string) {
    // Implementation
  }

  async subscribe(userId: string, subscriptionType: string) {
    // Implementation
  }
}
