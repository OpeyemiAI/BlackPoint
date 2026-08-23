import axios from 'axios';

const apiUrl = import.meta.env.VITE_API_URL || '';
export const baseUrl = `${apiUrl}/api`;

export const api = axios.create({
  baseURL: baseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});


const refreshAccessToken = async () => {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    const response = await axios.post(`${baseUrl}/auth/refresh-token`, { refreshToken });
    const { token } = response.data.data;

    // Store the new access token in localStorage
    localStorage.setItem('authToken', token);

    return token;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    console.error('Authentication failed');
    // throw error;
    // console.clear();
  }
};

// Interceptor to attach token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');

    // If token exists, attach it to headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle 401 errors and refresh the token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const newAccessToken = await refreshAccessToken();

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // Retry the original request with the new token
        return api(originalRequest);
      } catch (tokenRefreshError) {
        // If refresh token is also expired or any error occurs, log out or handle accordingly
        console.error('Failed to refresh token, logging out...', tokenRefreshError);
        localStorage.removeItem('authToken');
        localStorage.removeItem('refreshToken');
      }
    } else if (error.response?.status === 500) {
      return Promise.reject('Can\'t connect to our server. Try again later')
    }

    return Promise.reject(error);
  }
);