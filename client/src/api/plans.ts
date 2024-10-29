import { api } from "./axiosApi";

export const updatePlan = async (planId: string) => {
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
