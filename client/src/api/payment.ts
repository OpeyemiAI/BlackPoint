import { baseUrl } from '.';

export const getPayments = async (query: string | undefined) => {
  try {
    const response = await fetch(`${baseUrl}/payment${query ? `?${query}` : ''}`, {
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Failed to fetch payments');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
