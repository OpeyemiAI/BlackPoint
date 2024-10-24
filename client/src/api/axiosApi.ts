import axios from 'axios';

export const baseUrl = `${import.meta.env.VITE_API_URL}/api`;

export const api = axios.create({
  baseURL: baseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});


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