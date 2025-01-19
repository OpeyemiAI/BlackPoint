import { IReports } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import { RatingModel } from '../models/ratings';
import { UserModel } from '../models/users';

export default class RatingService {
  async getRatingById(ratingId: string) {
    const rating = await RatingModel.findById(ratingId);
    if (rating) return rating;
    return null;
  }

  async getRatings(page: number = 1, limit?: number) {
    const query = RatingModel.find()
      .populate('postedBy')
      .skip((page - 1) * (limit || 0));

    if (limit && limit > 0) {
      query.limit(limit);
    }

    const ratings = await query.exec();
    const count = await RatingModel.countDocuments();

    return {
      ratings,
      total: count,
      page,
      pages: limit ? Math.ceil(count / limit) : 1,
    };
  }

  async createRating(
    activeUserId: string,
    payload: { userId: string; rating: string; review: string }
  ) {
    const { userId, rating, review } = payload;

    if (activeUserId === userId) {
      throw new HttpError('You cannot review yourself.');
    }

    try {
      // Try to update the rating if it exists
      const ratingExists = await RatingModel.findOneAndUpdate(
        { reviewer: activeUserId, user: userId },
        { rating, review },
        { new: true } // This option returns the updated document
      );
      console.log(1);
      if (ratingExists) {
        console.log(2);
        // If an existing rating was updated, recalculate the user's average rating
        await this.updateUserRating(userId);
        return ratingExists;
      }

      console.log(3);
      // If no existing rating was found, create a new one
      const newRating = await RatingModel.create({
        reviewer: activeUserId,
        user: userId,
        rating,
        review,
      });

      // Recalculate the user's average rating after creating a new rating
      await this.updateUserRating(userId);
      return newRating;
    } catch (error) {
      throw new HttpError((error as any).message || 'Something went wrong...', 400);
    }
  }

  async updateUserRating(userId: string) {
    console.log('UPDATING RATING');
    const totalRatings = await RatingModel.find({ user: userId });

    console.log(totalRatings);

    const averageRating =
      totalRatings.reduce((acc, review) => acc + review.rating, 0) / totalRatings.length;

    console.log(averageRating);
    await UserModel.updateOne({ _id: userId }, { rating: averageRating });
    return 0;
  }

  //   async updateRating(ratingId: string, payload: Partial<IReports>) {
  //     const rating = await this.getRatingById(ratingId);
  //     if (!rating) throw new HttpError('Rating not found', 404);

  //     await rating.updateOne(payload);
  //     return rating;
  //   }

  async deleteRating(ratingId: string) {
    const rating = await RatingModel.findByIdAndDelete(ratingId);
    if (!rating) throw new HttpError('Rating not found', 404);
    return rating;
  }
}
