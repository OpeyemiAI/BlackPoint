import { SUBSCRIPTION_TYPE } from "../interfaces";
import { SubscriptionModel } from "../models/subscriptions";

export default class SubscriptionService {

    async createFreeTrialSubscription(userId: string) {
        const startDate = new Date();
        const endDate = new Date();
        endDate.setDate(startDate.getDate() + 7); // 7 day free trial

        const trialSubscription = new SubscriptionModel({
            user: userId,
            type: SUBSCRIPTION_TYPE.TRIAL,
            startDate,
            endDate
        })

        await trialSubscription.save();
        return trialSubscription;
    }

    async createPaidSubscription(userId: string, paymentId: string) {
        const startDate = new Date();
        const endDate = new Date();
        // 1 month subscription
        endDate.setFullYear(startDate.getMonth() + 1);

        const paidSubscription = new SubscriptionModel({
            user: userId,
            type: SUBSCRIPTION_TYPE.PAID,
            startDate,
            endDate,
            payment: paymentId
        })

        await paidSubscription.save();
        return paidSubscription;
    }

}