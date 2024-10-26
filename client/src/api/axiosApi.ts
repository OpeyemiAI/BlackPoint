import axios from 'axios';

export const baseUrl = `${import.meta.env.VITE_API_URL}/api`;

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
    const response = await axios.post(`${baseUrl}/auth/refresh-token`, { token: refreshToken });
    const { accessToken } = response.data;

    // Store the new access token in localStorage
    localStorage.setItem('authToken', accessToken);

    return accessToken;
  } catch (error) {
    console.error('Failed to refresh access token', error);
    throw error;
  }
};

// Interceptor to attach token to every request
api.interceptors.request.use(
  (config) => {
    // Retrieve token from localStorage or any other storage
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
  (response) => response, // If the response is successful, just return it
  async (error) => {
    const originalRequest = error.config;

    // Check if the error is due to an expired token (401) and refreshToken is available
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Avoid infinite loops in case of multiple 401 errors

      try {
        // Request a new access token using the refresh token
        const newAccessToken = await refreshAccessToken();

        // Update the original request's Authorization header with the new access token
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // Retry the original request with the new token
        return api(originalRequest);
      } catch (tokenRefreshError) {
        // If refresh token is also expired or any error occurs, log out or handle accordingly
        console.error('Failed to refresh token, logging out...', tokenRefreshError);
        localStorage.removeItem('authToken');
        localStorage.removeItem('refreshToken');
      }
    }

    return Promise.reject(error); // If it is not 401, return the error
  }
);