import { api } from "./axiosApi";

export const getCurrencies = async () => {
    try {
        const response = await api.get('/currency');
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data.data;
    } catch (error) {
        return error;
    }
};

export const createCurrency = async (payload: { symbol: string; name: string; rate: string }) => {
    try {
        const response = await api.post(`/currency`, JSON.stringify(payload));
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data.data;
    } catch (error) {
        return error;
    }
};


export const manageCurrency = async (id: string, payload: { active: boolean }) => {
    try {
        const response = await api.patch(`/currency/${id}`, JSON.stringify(payload));
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data.data;
    } catch (error) {
        return error;
    }
};

export const deleteCurrency = async (id: string) => {
    try {
        const response = await api.delete(`/currency/${id}`);
        if (!response.data.success) {
            throw new Error(response.data.message);
        }
        return response.data.data;
    } catch (error) {
        return error;
    }
};



