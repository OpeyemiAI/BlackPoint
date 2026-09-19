import { HttpError } from '../middlewares/error.handler';
import { RatingModel } from '../models/ratings';
import { CurrencyModel } from '../models/currency';
import { PaymentModel } from '../models/payment';
import { TradeModel } from '../models/trades';
import { UserModel } from '../models/users';
import { comparePassword, hashPassword } from '../utils';
import storageService from './cloudinary.service';
import mailService from './mail.service';
import { BankModel } from '../models/banks';
import { ActivityModel } from '../models/activities';
import { ReportModel } from '../models/reports';

export default class UserService {
  async getUserById(userId: string) {
    const user = await UserModel.findById(userId);
    if (user) return user;
    return null;
  }

  async getUser(userId: string, { includeTrades }: { includeTrades: boolean }) {
    try {
      const user = await UserModel.findById(userId).populate(
        'subscription',
        'status type'
      );

      if (user) {
        const userReviewsCount = await RatingModel.countDocuments({ user: userId });
        const tradesReviewCount = await TradeModel.countDocuments({ postedBy: userId });
        const reportsCount = await ReportModel.countDocuments({ reportedUser: userId });
        const totalTradesViews = await TradeModel.aggregate([
          { $match: { postedBy: userId } },
          { $group: { _id: null, views: { $sum: '$views' } } },
        ]);

        if (includeTrades) {
          const trades = await TradeModel.find({ postedBy: userId }).populate('postedBy');
          return {
            user,
            reviewCount: userReviewsCount,
            tradesCount: tradesReviewCount,
            trades,
          };
        }

        return {
          user,
          reviewCount: userReviewsCount,
          tradesCount: tradesReviewCount,
          reportsCount,
          totalTradesViews: totalTradesViews[0] ? totalTradesViews[0].views : 0,
        };
      }
    } catch (error) {
      console.log(error);
      throw new HttpError('Error fetching user', 400);
    }
    return null;
  }

  async getUserByEmail(email: string) {
    const user = await UserModel.findOne({ email });
    if (user) return user;
    return null;
  }

  async getRecentActivities(length = 5) {
    const Activities = await ActivityModel.find().sort({ createdAt: -1 }).limit(length);
    return Activities;
  }

  async getAnalytics() {
    try {
      const now = new Date();
      const thirtyDaysAgo = new Date(now);
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const previousThirtyDaysStart = new Date(thirtyDaysAgo);
      previousThirtyDaysStart.setDate(previousThirtyDaysStart.getDate() - 30);

      const weekStart = new Date(now);
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      weekStart.setHours(0, 0, 0, 0);

      const previousWeekStart = new Date(weekStart);
      previousWeekStart.setDate(previousWeekStart.getDate() - 7);

      const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
      const activeTradeFilter = { status: { $in: ['published', 'completed'] } };

      const UsersCount = await UserModel.countDocuments({
        status: { $ne: 'blocked' },
      });
      const Payments = await PaymentModel.find({
        // createdAt: { $gte: start, $lte: endDate },
      });
      const TradesCount = await TradeModel.countDocuments({
        // createdAt: { $gte: start, $lte: endDate },
      });
      const CurrenciesCount = await CurrencyModel.countDocuments({
        // createdAt: { $gte: start, $lte: endDate },
      });

      const totalRevenue = Payments.reduce((sum, payment) => sum + payment.amount, 0);
      const Trades = await TradeModel.find({});
      const Activities = await this.getRecentActivities(5);

      const [
        newTraders,
        previousNewTraders,
        totalActiveTraders,
        totalCompletedTrades,
        liveTradeCounter,
        activeTradeCount,
        activeTraderIds,
        topTraders,
        topTradersThisWeek,
        topActivePairs,
        monthlyTradeVolume,
        userGrowth,
        recentTrades,
        weekTradeCount,
        previousWeekTradeCount,
      ] = await Promise.all([
        UserModel.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
        UserModel.countDocuments({
          createdAt: { $gte: previousThirtyDaysStart, $lt: thirtyDaysAgo },
        }),
        UserModel.countDocuments({ status: 'active' }),
        TradeModel.countDocuments({ status: 'completed' }),
        TradeModel.countDocuments({ status: 'published' }),
        TradeModel.countDocuments(activeTradeFilter),
        TradeModel.aggregate([
          { $match: { ...activeTradeFilter, postedBy: { $exists: true, $ne: null } } },
          { $group: { _id: '$postedBy' } },
        ]),
        TradeModel.aggregate([
          { $match: activeTradeFilter },
          { $group: { _id: '$postedBy', tradeCount: { $sum: 1 } } },
          { $sort: { tradeCount: -1 } },
          { $limit: 5 },
        ]),
        TradeModel.aggregate([
          {
            $match: {
              ...activeTradeFilter,
              posted_at: { $gte: weekStart },
            },
          },
          { $group: { _id: '$postedBy', tradeCount: { $sum: 1 } } },
          { $sort: { tradeCount: -1 } },
          { $limit: 5 },
        ]),
        TradeModel.aggregate([
          { $match: activeTradeFilter },
          {
            $project: {
              pair: {
                $concat: [
                  { $ifNull: ['$currencysell', 'Unknown'] },
                  ' / ',
                  { $ifNull: ['$currencybuy', 'Unknown'] },
                ],
              },
            },
          },
          { $group: { _id: '$pair', tradeCount: { $sum: 1 } } },
          { $sort: { tradeCount: -1 } },
          { $limit: 5 },
        ]),
        TradeModel.aggregate([
          {
            $match: {
              ...activeTradeFilter,
              posted_at: { $gte: sixMonthsAgo },
            },
          },
          {
            $group: {
              _id: { $dateToString: { format: '%Y-%m', date: '$posted_at' } },
              tradeCount: { $sum: 1 },
            },
          },
          { $sort: { _id: 1 } },
        ]),
        UserModel.aggregate([
          { $match: { createdAt: { $gte: sixMonthsAgo } } },
          {
            $group: {
              _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
              userCount: { $sum: 1 },
            },
          },
          { $sort: { _id: 1 } },
        ]),
        TradeModel.find(activeTradeFilter)
          .sort({ posted_at: -1 })
          .limit(8)
          .populate('postedBy', 'firstName lastName profilePicture rating'),
        TradeModel.countDocuments({
          ...activeTradeFilter,
          posted_at: { $gte: weekStart },
        }),
        TradeModel.countDocuments({
          ...activeTradeFilter,
          posted_at: { $gte: previousWeekStart, $lt: weekStart },
        }),
      ]);

      const leaderboardUserIds = [
        ...topTraders.map((entry) => entry._id),
        ...topTradersThisWeek.map((entry) => entry._id),
      ].filter(Boolean);
      const leaderboardUsers = await UserModel.find({
        _id: { $in: leaderboardUserIds },
      }).select('firstName lastName profilePicture rating');
      const leaderboardById = new Map(
        leaderboardUsers.map((user) => [String(user._id), user])
      );

      const formatLeaderboard = (entries: any[]) =>
        entries.map((entry) => ({
          trader: leaderboardById.get(String(entry._id)) || null,
          tradeCount: entry.tradeCount,
        }));

      const percentChange = (current: number, previous: number) => {
        if (previous === 0) return current > 0 ? 100 : 0;
        return Math.round(((current - previous) / previous) * 100);
      };

      const monthLabels = Array.from({ length: 6 }, (_, index) => {
        const month = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
        return month.toISOString().slice(0, 7);
      });
      const monthlyTradesByMonth = new Map(
        monthlyTradeVolume.map((entry) => [entry._id, entry.tradeCount])
      );
      const usersByMonth = new Map(
        userGrowth.map((entry) => [entry._id, entry.userCount])
      );

      return {
        UsersCount,
        totalRevenue,
        TradesCount,
        CurrenciesCount,
        Trades,
        Activities,
        Payments,
        metrics: {
          newTraders,
          totalActiveTraders,
          totalCompletedTrades,
          liveTradeCounter,
          averageTradesPerTrader: activeTraderIds.length
            ? Number((activeTradeCount / activeTraderIds.length).toFixed(1))
            : 0,
          topTraders: formatLeaderboard(topTraders),
          topTradersThisWeek: formatLeaderboard(topTradersThisWeek),
          topActivePairs: topActivePairs.map((entry) => ({
            pair: entry._id,
            tradeCount: entry.tradeCount,
          })),
          monthlyTradeVolume: {
            labels: monthLabels,
            values: monthLabels.map((month) => monthlyTradesByMonth.get(month) || 0),
          },
          userGrowth: {
            labels: monthLabels,
            values: monthLabels.map((month) => usersByMonth.get(month) || 0),
          },
          platformImprovements: [
            {
              label: 'New traders',
              value: percentChange(newTraders, previousNewTraders),
            },
            {
              label: 'Weekly trade activity',
              value: percentChange(weekTradeCount, previousWeekTradeCount),
            },
            {
              label: 'Active traders',
              value: totalActiveTraders,
              absolute: true,
            },
          ],
          recentTrades,
        },
      };
    } catch (error) {
      throw new HttpError('Error fetching analytics', 400);
    }
  }

  async getUserTrades(
    filter: any = {},
    search: string = '',
    page: number = 1,
    limit: number = 10
  ) {
    filter = {
      ...filter,
      status: filter.status || 'published',
    };

    if (search) {
      filter = {
        ...filter,
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ],
      };
    }

    const trades = await TradeModel.find(filter)
      .populate('postedBy')
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();

    const count = await TradeModel.countDocuments(filter);

    return {
      trades,
      total: count,
      page,
      pages: Math.ceil(count / limit),
    };
  }

  async getUserTrade(userId: string, tradeId: string) {
    const trade = await TradeModel.findOne({ _id: tradeId, postedBy: userId });
    return trade;
  }

  async getUsers(
    filter: any = {},
    search: string = '',
    page: number = 1,
    limit?: number
  ) {
    if (search) {
      filter = {
        ...filter,
        $or: [
          { firstName: { $regex: search, $options: 'i' } },
          { lastName: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { phoneNumber: { $regex: search, $options: 'i' } },
        ],
      };
    }

    const query = UserModel.find(filter)
      .populate('subscription')
      .skip((page - 1) * (limit || 0));

    if (limit && limit > 0) {
      query.limit(limit);
    }

    const users = await query.exec();
    const count = await UserModel.countDocuments(filter);

    return {
      users,
      total: count,
      page,
      pages: limit ? Math.ceil(count / limit) : 1,
    };
  }

  async manageUser(id: string, action: 'activate' | 'block' | 'restrict'): Promise<any> {
    const values = {
      activate: 'active',
      block: 'blocked',
      restrict: 'restricted',
    };
    const user = await UserModel.findOneAndUpdate(
      { _id: id },
      { status: values[action] },
      { new: true }
    );
    return user;
  }

  async publishTrade(userId: string, tradeId: string, payload: any) {
    const trade = await TradeModel.findOne({ _id: tradeId, postedBy: userId });
    if (!trade) {
      throw new HttpError('Trade not found', 404);
    }

    // if (trade.status === 'published') {
    //   throw new HttpError('This trade is already published', 400);
    // }

    trade.status = 'published';

    // Check if any of the payload changes
    if (payload.title) trade.title = payload.title;
    if (payload.currency) trade.currencysell = payload.currency;
    if (payload.currency) trade.currencybuy = payload.currency;
    if (payload.minRate) trade.minRate = payload.minRate;
    if (payload.maxRate) trade.maxRate = payload.maxRate;
    if (payload.paymentMode) trade.paymentMode = payload.paymentMode;
    if (payload.description) trade.description = payload.description;

    await trade.save();
    return trade;
  }

  async uploadProfilePicture(userId: string, file: Express.Multer.File) {
    const user = await this.getUserById(userId);
    if (!user) {
      throw new HttpError('User not found', 404);
    }

    if (!file) {
      throw new HttpError('Image file can not be empty', 400);
    }

    const b64 = Buffer.from(file.buffer).toString('base64');
    const imageFileBuffer = 'data:' + file.mimetype + ';base64,' + b64;

    const profilePicture = await storageService.uploadImage(
      imageFileBuffer,
      user._id as string
    );
    user.profilePicture = profilePicture;
    await user.save();
    return user;
  }

  async updateUser(userId: string, payload: any) {
    const allowedFields = ['firstName', 'lastName', 'phoneNumber', 'profilePicture'];

    // Filter out fields with null or empty values
    const filteredPayload = Object.keys(payload).reduce((acc, key) => {
      if (
        allowedFields.includes(key) &&
        payload[key] !== undefined &&
        payload[key] !== null &&
        payload[key] !== ''
      ) {
        acc[key] = payload[key];
      }
      return acc;
    }, {} as Record<string, any>);

    if (Object.keys(filteredPayload).length === 0) {
      throw new HttpError('No valid fields to update', 400);
    }

    const user = await UserModel.findByIdAndUpdate(userId, filteredPayload, {
      new: true,
    });
    return user;
  }

  async deleteUser(userId: string) {
    const user = await UserModel.findOneAndDelete({ _id: userId });

    if (!user) {
      throw new Error('User not found');
    }

    await TradeModel.deleteMany({ postedBy: userId });
    await ReportModel.deleteMany({ postedBy: userId });
    return user;
  }

  async changePassword(userId: string, oldPassword: string, newPassword: string) {
    const user = await this.getUserById(userId);
    if (!user || !user.password) throw new HttpError('User not found', 404);

    const isValidPassword = await comparePassword(oldPassword, user.password);
    if (!isValidPassword) throw new HttpError('Incorrect old password', 403);

    const hashedPassword = await hashPassword(newPassword);

    const updatedUser = await UserModel.findOneAndUpdate(
      { _id: userId },
      { password: hashedPassword },
      { new: true }
    );

    return updatedUser && true;
  }

  async deleteTrade(userId: string, tradeId: string) {
    const trade = await TradeModel.findOneAndDelete({ _id: tradeId, postedBy: userId });
    console.log({ trade });
    return trade;
  }

  async updateSubscription(userId: string, subscriptionId: string) {
    const user = await this.getUserById(userId);
    if (!user || !user.password) throw new HttpError('User not found', 404);

    const updatedUser = await UserModel.findOneAndUpdate(
      { _id: userId },
      { subscription: subscriptionId },
      { new: true }
    ).populate('subscription');

    return updatedUser;
  }

  async addRating(userId: string, reviewerId: string, rating: number, comment: string) {
    try {
      const newRating = await RatingModel.create({
        user: userId,
        reviewer: reviewerId,
        rating,
        comment,
      });
      await UserModel.updateRating(userId as any);

      return newRating;
    } catch (error: any) {
      if (error.code === 11000) {
        throw new HttpError('You have already rated this user', 409);
      }
      throw new Error(error);
    }
  }

  async getBanks() {
    const banks = await BankModel.find();
    return banks;
  }

  async contactUs(body: any) {
    const { email: to, fullname, phoneNumber, message } = body;
    await mailService.sendContactUsMail(to, fullname, phoneNumber, message);
    return true;
  }
}
