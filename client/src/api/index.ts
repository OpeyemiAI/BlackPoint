import { trades } from '@/data';
import { Trade } from '@/types';

export const getTradeById = (id: string): Promise<Trade | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const trade = trades.find((trade) => trade.id === id);
      resolve(trade || null);
    });
  });
};
