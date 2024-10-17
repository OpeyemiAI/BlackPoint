/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';

export const baseUrl = `${import.meta.env.VITE_API_URL}/api`;

export const api = axios.create({
  baseURL: baseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});
