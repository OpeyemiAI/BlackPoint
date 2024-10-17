import { api } from '.';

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
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.response) {
      // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
      throw new Error(error.response.data.message || 'An error occurred during signup. Please try again later.');
    } else {
      throw new Error('Signup failed');
    }
  }

};


export const forgotPassword = async (email: string) => {
  try {
    const response = await api.post('/auth/forgot-password', JSON.stringify({ email }));
    if (!response.data.success) {
      console.log(response.data.message)
      throw new Error(response.data.message);
    }
    const data = await response.data;
    console.log(data);
    return data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.response) {
      // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }

}