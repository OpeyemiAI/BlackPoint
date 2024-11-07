import { model, Schema } from 'mongoose';
import { IUser, IUserModel } from '../interfaces';
import { RatingModel } from './ratings';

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
    isAdmin: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false },
    subscription: { type: Schema.Types.ObjectId, ref: 'Subscription' },
    status: {
      type: String,
      default: 'active',
      enum: ['active', 'blocked', 'restricted'],
    },
    googleId: { type: String, unique: true, sparse: true },
    isGoogleUser: { type: Boolean, default: false },
    lastSeen: { type: Date, default: Date.now() }
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        delete ret.password;
        delete ret.googleId;
        return ret;
      },
    },
  }
);

// Mehtod to calculate and update the ratings to a user
userSchema.statics.updateRating = async function (userId: Schema.Types.ObjectId) {
  const result = await RatingModel.aggregate([
    { $match: { user: userId } },
    {
      $group: {
        _id: '$user',
        averageRating: { $avg: '$rating' },
      },
    },
  ]);

  const averageRating = result[0]?.averageRating || 0;

  await this.findByIdAndUpdate(userId, { rating: averageRating });
};

userSchema.virtual('reviews', {
  ref: 'Rating',
  localField: '_id',
  foreignField: 'user',
  justOne: false,
});

userSchema.virtual('reviews', {
  ref: 'Rating',
  localField: '_id',
  foreignField: 'user',
  justOne: false,
});

export const UserModel = model<IUser, IUserModel>('User', userSchema);
