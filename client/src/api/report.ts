/* eslint-disable @typescript-eslint/no-explicit-any */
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
    // console.log(formData);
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

export const resolveReport = async (id: string) => {
  try {
    const response = await api.put(`/reports/${id}`, {
      status: 'resolved',
    });
    return response.data.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(
        error.response.data.message ||
          'An error occurred during signup. Please try again later.'
      );
    } else {
      throw new Error('Something went wrong');
    }
  }
};

export const dismissReport = async (id: string) => {
  try {
    const response = await api.put(`/reports/${id}`, {
      status: 'dismissed',
    });
    return response.data.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(
        error.response.data.message ||
          'An error occurred during signup. Please try again later.'
      );
    } else {
      throw new Error('Something went wrong');
    }
  }
};
