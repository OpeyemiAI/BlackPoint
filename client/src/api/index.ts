import axios from 'axios';

export const baseUrl = `${import.meta.env.VITE_API_URL}/api`;

export const api = axios.create({
  baseURL: baseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

interface TradeData {
  title: string;
  currency: string;
  rate: string;
  paymentMode: string;
  description: string;
}

interface UserData {
  id: string;
  action: 'activate' | 'block' | 'restrict';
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

export const manageUser = async (userData: UserData) => {
  try {
    const response = await fetch(`${baseUrl}/user/manage`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ ...userData }),
    });
    if (!response.ok) {
      throw new Error('Failed to manage user');
    }
    const data = await response.json();
    return data.data;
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

export const getTrades = async () => {
  try {
    const response = await fetch(`${baseUrl}/trades`, { credentials: 'include' });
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

export const getUsers = async () => {
  try {
    const response = await fetch(`${baseUrl}/user/users`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to load users');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const deleteUser = async (id: string) => {
  try {
    const response = await fetch(`${baseUrl}/user/users/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to delete user');
    }
    return;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getCurrencies = async () => {
  try {
    const response = await fetch(`${baseUrl}/currency`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to load currencies');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const deleteCurrency = async (id: string) => {
  try {
    const response = await fetch(`${baseUrl}/currency/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to delete currency');
    }
    return;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const manageCurrency = async (id: string, payload: {}) => {
  try {
    const response = await fetch(`${baseUrl}/currency/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to update currency');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const createCurrency = async (payload: {}) => {
  try {
    const response = await fetch(`${baseUrl}/currency`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to create currency');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
