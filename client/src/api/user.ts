/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from './axiosApi';

interface UserData {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
}

export const changePassword = async (oldPassword: string, newPassword: string) => {
  try {
    const response = await api.patch('/user/change-password', JSON.stringify({ oldPassword, newPassword }));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    return response.data.message;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred. Please try again later.');
    } else {
      throw new Error('Something went wrong');
    }
  }

};


export const uploadProfilePicture = async (file: File) => {
  const formData = new FormData();
  formData.append('profilePicture', file);

  try {
    const response = await api.put('/user/update-picture', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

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

};


export const updateUserInfo = async (userInfo: Partial<UserData>) => {
  try {
    const response = await api.patch('/user/update', userInfo);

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


export const getUserDetails = async (userId: string) => {
  try {
    const response = await api.patch(`/users/${userId}`);

    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
}