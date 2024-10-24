/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "./axiosApi";

export const getMessages = async (messageId: string) => {
    try {
        const response = await api.get(`/messages/${messageId}`);
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data.data;
    } catch (error) {
        return error;
    }
};

export const getConversation = async (conversationId: string) => {
    try {
        const response = await api.get(`/conversations/${conversationId}`);
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data.data;
    } catch (error) {
        return error;
    }
};


export const getConversations = async () => {
    try {
        const response = await api.get('/conversations');
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data;
    } catch (error) {
        return error;
    }
};

export const getConversationWithUser = async (receiverId: string) => {
    try {
        const response = await api.get(`/conversations/user/${receiverId}`);
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        console.log("Response from getConversationWithUser", response.data.data)
        return response.data.data;
    } catch (error) {
        return error;
    }
};    