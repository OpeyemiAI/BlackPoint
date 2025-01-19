/* eslint-disable no-useless-catch */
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
    const response = await api.patch(
      '/user/change-password',
      JSON.stringify({ oldPassword, newPassword })
    );
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    return response.data.message;
  } catch (error: any) {
    if (error.response) {
      throw new Error(
        error.response.data.message || 'An error occurred. Please try again later.'
      );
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
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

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
};

export const getUser = async (userId: string, query: string | undefined = undefined) => {
  try {
    const response = await api.get(`/user/${userId}${query ? `?${query}` : ''}`);
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    return response.data.data;
  } catch (error) {
    return error;
  }
};

export const getUsers = async () => {
  try {
    const response = await api.get('/user/users');

    if (!response.data.success) {
      throw new Error('Failed to load users');
    }
    return response.data.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const deleteUser = async (id: string) => {
  try {
    const response = await api.delete(`/user/users/${id}`);
    if (response.status !== 204) {
      throw new Error('Failed to delete user');
    }
    return;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const manageUser = async (userData: {
  id: string;
  action: 'activate' | 'block' | 'restrict';
}) => {
  try {
    const response = await api.patch('/user/manage', userData);

    if (!response.data.success) {
      throw new Error('Failed to manage user');
    }
    return response.data.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const getAnalytics = async () => {
  try {
    const response = await api.get('/analytics');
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
};

export const reportUser = async (
  reported: string,
  description: string,
  files: File[]
) => {
  const formData = new FormData();
  files.forEach((image) => formData.append('files', image));
  formData.append('reportedUser', reported);
  formData.append('description', description);

  try {
    const response = await api.post('/reports/create', formData, {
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
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const reviewUser = async (userId: string, description: string, rating: string) => {
  try {
    const response = await api.post(`/users/${userId}/reviews`, {
      comment: description,
      rating,
    });
    if (!response.data.success) {
      throw new Error(response.data.message);
    }
    return response.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(error.response.data.message || 'An error occurred.');
    } else {
      throw new Error('Something went wrong.');
    }
  }
};

export const contactUs = async (
  email: string,
  fullname: string,
  phoneNumber: string,
  message: string
) => {
  try {
    const response = await api.post(
      '/user/contact',
      JSON.stringify({ email, fullname, phoneNumber, message })
    );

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
};

export const getBanks = async () => {
  try {
    const response = await api.get('/banks');
    if (!response.data.success) {
      throw new Error(response.data.message);
    }

    return response.data.data;
  } catch (error) {
    // console.log('Cannot fetch available banks', error);
    throw error;
  }
};
