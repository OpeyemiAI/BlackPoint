/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "./axiosApi";

export const payForSubscription = async ({ planId }: { planId: string }) => {
    try {
        const response = await api.post(`/subscriptions/subscribe`, JSON.stringify({ planId }));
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

export const verifySubscription = async (reference: string) => {
    try {
        const response = await api.get(`/subscriptions/verify/${reference}`);
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data;
    } catch (error: any) {
        if (error.response) {
            throw new Error(error.response.data.message || error || 'An error occurred.');
        } else {
            throw new Error('Something went wrong. Try again later.');
        }
    }
};
