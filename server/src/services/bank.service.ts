import axios from "axios";
import { BankModel } from "../models/banks";

export const fetchAndSaveBanks = async (): Promise<void> => {
    try {
        const response = await axios.get('https://api.paystack.co/bank');
        const { data } = response.data;

        for (const bank of data) {
            await BankModel.updateOne(
                { code: bank.code },
                {
                    $set: {
                        name: bank.name,
                        code: bank.code,
                        currency: bank.currency,
                        country: bank.country,
                    }
                },
                { upsert: true }
            );
        }
    } catch (error) {
        console.error(error);
    }
}