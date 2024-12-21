import { ICurrency } from '../interfaces';
import { HttpError } from '../middlewares/error.handler';
import { CurrencyModel } from '../models/currency';
import { createActivity } from '../utils';

export default class CurrencyService {
  async getCurrencyById(currencyId: string) {
    const currency = await CurrencyModel.findById(currencyId);
    if (currency) return currency;
    return null;
  }

  async getCurrencies(
    filter: Record<string, any> = {},
    search: string = '',
    page: number = 1,
    limit?: number
  ): Promise<{
    currencies: any[];
    total: number;
    page: number;
    pages: number;
  }> {
    try {
      if (search) {
        filter = {
          ...filter,
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { symbol: { $regex: search, $options: 'i' } },
            { rate: { $regex: search, $options: 'i' } },
          ],
        };
      }

      const query = CurrencyModel.find(filter).skip((page - 1) * (limit || 0));

      if (limit && limit > 0) {
        query.limit(limit);
      }

      const currencies = await query.exec();

      // Count total matching records
      const count = await CurrencyModel.countDocuments(filter);

      return {
        currencies,
        total: count,
        page,
        pages: limit ? Math.ceil(count / limit) : 1,
      };
    } catch (error: any) {
      throw new Error(`Error fetching currencies: ${error.message}`);
    }
  }

  async createCurrency(payload: ICurrency) {
    const currency = await CurrencyModel.create({
      ...payload,
    });

    await createActivity({
      type: 'INFO',
      title: 'New Currency',
      description: `A new currency '${payload.name}' has been created.`,
    });

    return currency;
  }

  async updateCurrency(currencyId: string, payload: Partial<ICurrency>) {
    const currency = await this.getCurrencyById(currencyId);
    if (!currency) throw new HttpError('Currency not found', 404);

    await currency.updateOne(payload);
    return currency;
  }

  async deleteCurrency(currencyId: string) {
    const currency = await this.getCurrencyById(currencyId);
    if (!currency) throw new HttpError('Currency not found', 404);

    await currency.deleteOne();
    await createActivity({
      type: 'INFO',
      title: 'Currency Deletion',
      description: `'${currency.name}' currency has been deleted.`,
    });

    return true;
  }
}
