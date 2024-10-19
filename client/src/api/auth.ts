/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from './axiosApi';

interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const signup = async (userData: UserData) => {
  try {
    const response = await api.post('/auth/signup', JSON.stringify(userData));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    const data = await response.data;
    return data;
  } catch (error: any) {
    if (error.response) {
      // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
      throw new Error(error.response.data.message || 'An error occurred during signup. Please try again later.');
    } else {
      throw new Error('Something went wrong');
    }
  }

};


export const forgotPassword = async (email: string) => {
  try {
    const response = await api.post('/auth/forgot-password', JSON.stringify({ email }));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    const data = await response.data;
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


export const resetPassword = async (token: string, password: string) => {
  try {
    const response = await api.post('/auth/reset-password', JSON.stringify({ token, password }));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    const data = await response.data;
    return data;
  } catch (error: any) {
    if (error.response) {
      // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }

}

export const resendVerificationCode = async (email: string) => {
  try {
    const response = await api.post('/auth/resend-verification', JSON.stringify({ email }));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    return response.data.message;
  } catch (error: any) {
    if (error.response) {
      // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
}


export const verifyEmailOTP = async (email: string, otp: string) => {
  try {
    const response = await api.post('/auth/verify-otp', JSON.stringify({ email, otp }));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    return response.data.data;
  } catch (error: any) {
    if (error.response) {
      // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
}