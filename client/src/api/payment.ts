import { api } from './axiosApi';

export const getPayments = async () => {
  try {
    const response = await api.get('/payments');
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    return response.data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
