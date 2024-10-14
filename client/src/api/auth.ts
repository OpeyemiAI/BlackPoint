import { baseUrl } from '.';

interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const signup = async (userData: UserData) => {
  try {
    const response = await fetch(`${baseUrl}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(userData),
    });
    if (!response.ok) {
      throw new Error('Failed to create user account');
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
