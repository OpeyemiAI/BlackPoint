import { HttpError } from "../middlewares/error.handler";
import { PlanModel } from "../models/plans";

export default class PlanService {
    async getPlans() {
        return PlanModel.find()
    }

    async getPlanById(id: string) {
        const plan = await PlanModel.findById(id);
        if (!plan) {
            throw new HttpError('Plan not found', 404);
        }
        return plan
    }

    async createPlan(name: string, amount: number, durationInMonths: number = 1) {
        const plan = new PlanModel({
            name, amount, durationInMonths
        })

        await plan.save();
        return plan;
    }

    async updatePlan(planId: string, name: string, newAmount: number) {
        const plan = await this.getPlanById(planId)

        plan.name = name
        plan.amount = newAmount;

        await plan.save();
        return plan;
    }


}