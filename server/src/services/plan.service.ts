import { HttpError } from "../middlewares/error.handler";
import { PlanModel } from "../models/plans";

export default class PlanService {

    async createPlan(name: string, amount: number, durationInMonths: number = 1) {
        const plan = new PlanModel({
            name, amount, durationInMonths
        })

        await plan.save();
        return plan;
    }

    async updatePlan(planName: string, newAmount: number, duration?: number) {
        const plan = await PlanModel.findOne({ name: planName });
        if (!plan) {
            throw new HttpError('Plan not found', 404);
        }

        plan.amount = newAmount;
        if (duration) {
            plan.durationInMonths = duration
        }

        await plan.save();
        return plan;
    }


}