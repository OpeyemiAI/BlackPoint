import { model, Schema } from 'mongoose';
import { IUser } from '../interfaces';

const userSchema = new Schema<IUser>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    phoneNumber: { type: String },
    profilePicture: {
      type: String,
      default: 'https://i.imgur.com/6VBx3io.png',
    },
    rating: { type: Number, default: 0 },
    isVerified: { type: Boolean, default: false },
    subscription: { type: Schema.Types.ObjectId, ref: 'Subscription' },
    status: {
      type: String,
      default: 'active',
      enum: ['active', 'blocked', 'restricted'],
    },
    googleId: { type: String, unique: true, sparse: true },
    isGoogleUser: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.password;
        delete ret.googleId;
        return ret;
      },
    },
  }
);

export const UserModel = model('User', userSchema);
