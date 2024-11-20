import { api } from "./axiosApi";

export const createPlan = async (payload: { name: string; amount: string }) => {
    try {
        const response = await api.post(`/plans`, JSON.stringify(payload));
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data;
    } catch (error) {
        return error;
    }
};


export const updatePlan = async (planId: string, payload: { name: string; amount: string }) => {
    try {
        const response = await api.patch(`/plans/${planId}`, JSON.stringify(payload));
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data;
    } catch (error) {
        return error;
    }
};

export const getPlan = async (planId: string) => {
    try {
        const response = await api.get(`/plans/${planId}`);
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data.data;
    } catch (error) {
        return error;
    }
};


export const getAllPlans = async () => {
    try {
        const response = await api.get('/plans');
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data;
    } catch (error) {
        return error;
    }
};
