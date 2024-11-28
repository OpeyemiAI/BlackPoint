import { api } from './axiosApi';

export const getReports = async () => {
  const response = await api.get(`/reports`);

  if (!response.data.success) {
    throw new Error('Failed to fetch reports');
  }

  return response.data.data;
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
