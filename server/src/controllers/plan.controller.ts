import { Request, Response } from "express";
import BaseController from "./base.controller";
import PlanService from "../services/plan.service";
import { planSchema, updatePlanSchema } from "../validation/plan";

export default class PlanController extends BaseController {
    private planService: PlanService;

    constructor() {
        super();
        this.planService = new PlanService();
    }

    async getPlan(req: Request, res: Response) {
        try {
            const { planId } = req.params
            console.log({ planId })
            const plan = await this.planService.getPlanById(planId);
            this.success(res, "Plan retrieved successfully", 200, plan);
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }

    async getPlans(req: Request, res: Response) {
        try {
            const plans = await this.planService.getPlans();
            this.success(res, "Plans retrieved successfully", 200, plans);
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }

    async create(req: Request, res: Response) {
        try {
            this.validate(planSchema, req.body);
            const { name, amount, duration } = req.body;
            const plan = await this.planService.createPlan(name, amount, duration);

            this.success(res, "Plan created successfully", 201, plan);
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }


    async update(req: Request, res: Response) {
        try {
            const { planId } = req.params;
            this.validate(updatePlanSchema, req.body);
            const { amount } = req.body;
            const plan = await this.planService.updatePlan(planId, amount);
            this.success(res, 'Plan verified successfully', 200, plan);
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }
}