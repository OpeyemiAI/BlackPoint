/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from './axiosApi';
export const baseUrl = `${import.meta.env.VITE_API_URL}/api`;

interface TradeData {
  title: string;
  currency: string;
  paymentMode: string[];
  paymentFrom: string;
  description: string;
  minRate: string;
  maxRate: string;
}

export const createTrade = async (tradeData: TradeData) => {
  try {
    const response = await api.post(`/trades/create`, JSON.stringify(tradeData));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    const data = await response.data.data;
    return data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const publishTrade = async (tradeData: TradeData) => {
  try {
    const response = await api.post(
      `/trades/create`,
      JSON.stringify({ ...tradeData, status: 'published' })
    );
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    const data = await response.data.data;

    return data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const publishDraftTrade = async (tradeId: string, tradeData: TradeData) => {
  try {
    const response = await api.post(
      `/user/trades/${tradeId}/publish`,
      JSON.stringify({ ...tradeData, status: 'published' })
    );
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    const data = await response.data.data;
    return data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const saveTrade = async (tradeData: TradeData) => {
  try {
    const response = await api.post(`/trades/create`, JSON.stringify(tradeData));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    return await response.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(
        error.response.data.message ||
          'An error occurred during signup. Please try again later.'
      );
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const getTrades = async (query: string) => {
  try {
    const response = await api.get(`/trades?${query}`);
    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    const data = await response.data.data;

    return data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const getTradeById = async (id: string) => {
  try {
    const response = await api.get(`/trades/${id}`);
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    return response.data.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const getUserTrades = async () => {
  try {
    const response = await api.get('/user/trades?status=published');
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    const data = await response.data.data;
    return data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const getUserDrafts = async () => {
  try {
    const response = await api.get('/user/trades?status=draft');
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    const data = await response.data.data;

    return data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const updateTrade = async (tradeId: string, tradeData: TradeData) => {
  try {
    const response = await api.put(`/trades/${tradeId}`, JSON.stringify(tradeData));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    const data = await response.data.data;

    return data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const DeleteTradeById = async (id: string) => {
  try {
    return await api.delete(`/user/trades/${id}`);
  } catch (error: any) {
    console.log({ error });
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const deleteTrade = async (id: string) => {
  try {
    const response = await api.delete(`trades/admin/${id}`);
    if (!response.data.success) {
      throw new Error('Failed to delete currency');
    }
    return;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const logInteraction = async (userId: string, tradeId: string, action: string) => {
  try {
    const response = await api.post(
      `/interactions`,
      JSON.stringify({ userId, tradeId, action })
    );
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    console.log({ response: response.data });
    return response.data.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};
