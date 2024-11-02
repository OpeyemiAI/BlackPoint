import { baseUrl } from '.';
import { api } from './axiosApi';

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

export const createReport = async (formData: FormData) => {
  try {
    console.log(formData);
    const response = await api.post('/reports/create', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  } catch (error) {
    return error;
  }
};
