// import { Trade } from '@/types';

export const baseUrl = `${import.meta.env.VITE_API_URL}/api`;

// export const getTradeById = (id: string): Promise<Trade | null> => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       const trade = trades.find((trade) => trade.id === id);
//       resolve(trade || null);
//     });
//   });
// };

interface TradeData {
  title: string;
  currency: string;
  rate: string;
  paymentMode: string;
  description: string;
}

export const createTrade = async (tradeData: TradeData) => {
  try {
    const response = await fetch(`${baseUrl}/trades/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(tradeData),
    });
    if (!response.ok) {
      throw new Error('Failed to create trade');
    }
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const publishTrade = async (tradeData: TradeData) => {
  try {
    const response = await fetch(`${baseUrl}/trades/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ ...tradeData, status: 'published' }),
    });
    if (!response.ok) {
      throw new Error('Failed to create trade');
    }
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const publishDraftTrade = async (tradeId: string, tradeData: TradeData) => {
  try {
    const response = await fetch(`${baseUrl}/user/trades/${tradeId}/publish`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ ...tradeData, status: 'published' }),
    });
    if (!response.ok) {
      throw new Error('Failed to create trade');
    }
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const saveTrade = async (tradeData: TradeData) => {
  try {
    const response = await fetch(`${baseUrl}/trades/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(tradeData),
    });
    if (!response.ok) {
      throw new Error('Failed to create trade');
    }
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getTrades = async (query: string) => {
  try {
    const response = await fetch(`${baseUrl}/trades${query && `?${query}`}`, {
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to fetch trades');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getTradeById = async (id: string) => {
  try {
    const response = await fetch(`${baseUrl}/trades/${id}`, {
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to fetch trade');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getUserTrades = async () => {
  try {
    const response = await fetch(`${baseUrl}/user/trades?status=published`, {
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to fetch trades');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getUserDrafts = async () => {
  try {
    const response = await fetch(`${baseUrl}/user/trades?status=draft`, {
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to fetch trades');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const updateTrade = async (tradeData: TradeData, id: string) => {
  try {
    const response = await fetch(`${baseUrl}/user/trades/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(tradeData),
    });
    if (!response.ok) {
      throw new Error('Failed to update trade');
    }
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const deleteTrade = async (tradeId: string) => {
  try {
    const response = await fetch(`${baseUrl}/trades/admin/${tradeId}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to delete trade');
    }
    return;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
