import { baseUrl } from '.';

export const getReports = async () => {
  try {
    const response = await fetch(`${baseUrl}/reports`, { credentials: 'include' });
    if (!response.ok) {
      throw new Error('Failed to fetch reports');
    }
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
