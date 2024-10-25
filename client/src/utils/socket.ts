import { io } from 'socket.io-client';

const token = localStorage.getItem('authToken');

export const socket = io(import.meta.env.VITE_API_URL as string, {
    auth: { token },
    autoConnect: false,
});