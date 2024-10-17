/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from './axiosApi';

interface UserData {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
}

export const changePassword = async (oldPassword: string, newPassword: string, confirmPassword: string) => {
  try {
    const response = await api.post('/user/change-password', JSON.stringify({ oldPassword, newPassword, confirmPassword }));
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    return response.data.message;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred. Please try again later.');
    } else {
      throw new Error('Signup failed');
    }
  }

};


export const uploadProfilePicture = async (file: File) => {
  const formData = new FormData();
  formData.append('profilePicture', file);

  try {
    const response = await api.post('/user/upload-profile-picture', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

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

};


export const updateUserInfo = async (userInfo: Partial<UserData>) => {
  console.log("User data", userInfo)
  try {
    const response = await api.put('/user/update', userInfo);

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
