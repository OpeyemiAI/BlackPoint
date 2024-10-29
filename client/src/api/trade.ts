/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from './axiosApi';
export const baseUrl = `${import.meta.env.VITE_API_URL}/api`;

interface TradeData {
  title: string;
  currency: string;
  rate: string;
  paymentMode: string;
  description: string;
}

export const createTrade = async (tradeData: TradeData) => {
  try {
    const response = await api.post(`/trades/create`, JSON.stringify(tradeData));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    const data = await response.data.data;
    return data;
  } catch (error) {
    return error;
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
  } catch (error) {
    return error;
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
  } catch (error) {
    return error;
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
      // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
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
    const response = await fetch(`${baseUrl}/trades${query ? `?${query}` : ''}`, {
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to fetch trades');
    }

    const data = await response.json();

    return data.data;
  } catch (error: any) {
    if (error.response) {
      // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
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
  } catch (error) {
    return error;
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
      // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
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
      // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const updateTrade = async (tradeData: TradeData, id: string) => {
  try {
    const response = await api.put(`/user/trades/${id}`, JSON.stringify(tradeData));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    const data = await response.data.data;

    return data;
  } catch (error: any) {
    if (error.response) {
      // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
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
