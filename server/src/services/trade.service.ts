import { ITrade } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import { TradeModel } from '../models/trades';

export default class TradeService {
  async getTradeById(tradeId: string) {
    const trade = await TradeModel.findById(tradeId);
    if (trade) return trade;
    return null;
  }

  // async getTrades(filter: any, page: number, limit: number) {
  //   const trades = await TradeModel.find(filter)
  //     .skip((page - 1) * limit)
  //     .limit(limit)
  //     .exec();
  //   const count = await TradeModel.countDocuments(filter);
  //   return { trades, total: count, page, pages: Math.ceil(count / limit) };
  // }

  async getTrades(
    filter: any = {},
    search: string = '',
    page: number = 1,
    limit: number = 10
  ) {
    // Fetch published trades is no query is supplied.
    filter = {
      ...filter,
      status: filter.status || 'published',
    };

    if (search) {
      filter = {
        ...filter,
        $or: [
          { title: { $regex: search, $options: 'i' } }, // Case-insensitive search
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

  async createTrade(userId: string, payload: ITrade) {
    const trade = await TradeModel.create({
      ...payload,
      postedBy: userId,
    });
    console.log('Trade is ', trade);
    return trade;
  }

  async updateTrade(userId: string, tradeId: string, payload: ITrade) {
    const trade = await this.getTradeById(tradeId);
    if (!trade) throw new HttpError('Trade not found', 404);
    if (trade.status === 'published')
      throw new HttpError('Cannot edit a published trade', 400);
    if (String(trade.postedBy) !== userId) throw new HttpError('Unauthorized', 401);

    // Allow update only if trade is not published
    await trade.updateOne(payload);
    return trade;
  }

  async deleteTrade(userId: string, tradeId: string) {
    const trade = await this.getTradeById(tradeId);
    if (!trade) throw new HttpError('Trade not found', 404);
    if (String(trade.postedBy) !== userId) throw new HttpError('Unauthorized', 401);

    await trade.deleteOne();
    return true;
  }
}
