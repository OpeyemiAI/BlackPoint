import { api } from './axiosApi';

export const getCurrencies = async () => {
  const response = await api.get('currency');
  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
};

export const deleteCurrency = async (id: string) => {
  const response = await api.delete(`currency/${id}`);
  // console.log(response);

  if (response.status !== 204) {
    throw new Error('Failed to delete currency');
  }
};

export const manageCurrency = async (id: string, payload: object) => {
  const response = await api.patch(`/currency/${id}`, JSON.stringify(payload));

  if (!response.data.success) {
    throw new Error('Failed to update currency');
  }
  return response.data.data;
};

export const createCurrency = async (payload: object) => {
  const response = await api.post(`/currency`, JSON.stringify(payload));
  if (!response.data.success) {
    throw new Error('Failed to create currency');
  }
  return response.data.data;
};
