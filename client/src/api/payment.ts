import { api } from './axiosApi';

export const getPayments = async (query: string | undefined) => {
  // eslint-disable-next-line no-useless-catch
  try {
    const response = await api.get(`/payments?${query}`);
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    return response.data.data;
  } catch (error) {
    // console.log(error);
    throw error;
  }
};
