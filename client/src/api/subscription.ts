/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "./axiosApi";

export const payForSubscription = async ({ plan }: { plan: string }) => {
    console.log('The plan is ', { plan });
    try {
        const response = await api.post(`/subscriptions/subscribe`, JSON.stringify({ plan }));
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data.data;
    } catch (error) {
        return error;
    }
};

export const verifySubscription = async (reference: string) => {
    try {
        const response = await api.get(`/subscriptions/verify/${reference}`);
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data;
    } catch (error) {
        return error;
    }
};
