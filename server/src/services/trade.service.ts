import { ITrade } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import { CurrencyModel } from '../models/currency';
import { TradeModel } from '../models/trades';
import { UserInteractionModel } from '../models/userInteraction';

export default class TradeService {
  async getTradeById(tradeId: string) {
    const trade = await TradeModel.findById(tradeId);
    if (trade) return trade;
    return null;
  }

  async getTrades(
    query: {
      search?: string;
      status?: string;
      state?: string;
      country?: string;
      rating?: string;
      subscriptionType?: string;
      minRate?: string;
      maxRate?: string;
      sortBy?: string;
      sortOrder?: 'asc' | 'desc';
    },
    page: number = 1,
    limit?: number
  ) {
    const filter: any = {};

    if (query.status) filter.status = query.status;
    if (query.state) filter.state = query.state;
    if (query.country) filter.country = query.country;
    if (query.subscriptionType) filter.subscriptionType = query.subscriptionType;

    if (query.rating) filter.rating = { $gte: parseInt(query.rating) };
    if (query.minRate) filter.minRate = { $gte: parseFloat(query.minRate) };
    if (query.maxRate) {
      filter.maxRate = { ...filter.maxRate, $lte: parseFloat(query.maxRate) };
    }

    if (query.search) {
      filter.$or = [
        { title: { $regex: query.search, $options: 'i' } },
        { description: { $regex: query.search, $options: 'i' } },
      ];
    }

    // const sortField = query.sortBy || 'posted_at';
    // const sortOrder = query.sortOrder === 'asc' ? 1 : -1;
    // const sortOptions = { [sortField]: sortOrder };

    const tradesQuery = TradeModel.find(filter)
      .populate({
        path: 'postedBy',
        populate: {
          path: 'subscription',
        },
      })
      // .sort(sortOptions)
      .skip((page - 1) * (limit || 0));

    if (limit && limit > 0) {
      tradesQuery.limit(limit);
    }

    const trades = await tradesQuery.exec();

    const count = await TradeModel.countDocuments(filter);

    return {
      trades,
      total: count,
      page,
      pages: limit ? Math.ceil(count / limit) : 1,
    };
  }

  async createTrade(userId: string, payload: ITrade) {
    let trade;
    // // Fetch the user to check subscription status
    // const user = await UserModel.findById(userId).populate<{subscription: {status: string, type: string}}>('subscription');
    // if (!user) throw new HttpError('User not found', 404);

    // // Check subscription and enforce posting limits
    // if (!user.subscription) {
    //   throw new HttpError('Subscription required to post trades', 403);
    // }

    // if (user.status === 'restricted') {
    //   throw new HttpError('User account is restricted', 403);
    // } else if (user.status === 'blocked') {
    //   throw new HttpError('User account is blocked', 403);
    // }

    // const { type, status } = user.subscription;

    // // If the user is on a free trial, limit to a maximum of 3 trades
    // if (type === SUBSCRIPTION_TYPE.TRIAL && status === SUBSCRIPTION_STATUS.ACTIVE) {
    //   const userTradeCount = await TradeModel.countDocuments({ postedBy: userId });
    //   if (userTradeCount >= 3) {
    //     throw new HttpError('Free trial users can post a maximum of 3 trades', 403);
    //   }
    // } else if (status !== SUBSCRIPTION_STATUS.ACTIVE) {
    //   // Restrict posting if the subscription is not active
    //   throw new HttpError('Active subscription required to post trades', 403);
    // }

    console.log(payload);
    // TODO: Check the currency they're creating, and make sure it's active.
    const currency = await CurrencyModel.findOne({ name: payload.currencysell || payload.currencybuy });
    if (!currency) throw new HttpError('Invalid currency inputted.', 400);

    if (payload._id) {
      trade = await TradeModel.findByIdAndUpdate(payload.id, payload);
      // const trade = await TradeModel.findByIdAndUpdate(tradeId, { $inc: { views: 1 } });
      return trade;
    } else {
      // // If all conditions pass, create the trade
      trade = await TradeModel.create({
        ...payload,
        postedBy: userId,
      });
    }
    return trade;
  }

  async updateTrade(userId: string, tradeId: string, payload: ITrade) {
    const trade = await this.getTradeById(tradeId);
    if (!trade) throw new HttpError('Trade not found', 404);
    // if (trade.status === 'published')
    //   throw new HttpError('Cannot edit a published trade', 400);
    if (String(trade.postedBy) !== userId) throw new HttpError('Unauthorized', 401);

    // Allow update only if trade is not published
    await trade.updateOne(payload);
    return trade;
  }

  async deleteTrade(userId: string, tradeId: string) {
    const tradeExists = await this.getTradeById(tradeId);
    if (!tradeExists) throw new HttpError('Trade not found', 404);
    // if (String(trade.postedBy) !== userId) throw new HttpError('Unauthorized', 401);
    const trade = await TradeModel.findOneAndDelete({ _id: tradeId, postedBy: userId });

    if (!trade) return false;
    return true;
  }

  async deleteTradeAdmin(tradeId: string) {
    const trade = await this.getTradeById(tradeId);
    if (!trade) throw new HttpError('Trade not found', 404);

    await trade.deleteOne();
    return true;
  }

  async interactWithTrade(
    userId: string,
    tradeId: string,
    action: 'like' | 'view',
    ip?: string
  ) {
    const trade = await TradeModel.findById(tradeId);
    if (!trade) {
      throw new HttpError('Trade not found', 404);
    }

    await UserInteractionModel.create({
      user: userId || null,
      trade: tradeId,
      action,
      ip,
    });

    // Update counts based on interaction type
    if (action === 'view') {
      const trade = await TradeModel.findByIdAndUpdate(tradeId, { $inc: { views: 1 } });
    } else if (!userId && action === 'like') {
      await TradeModel.findByIdAndUpdate(tradeId, { $inc: { likesCount: 1 } });
    }
  }
}
