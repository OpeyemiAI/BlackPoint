import { Request, Response } from "express";
import BaseController from "./base.controller";
import SubscriptionService from "../services/subscription.service";
import { subscribeSchema } from "../validation/subscription";

export default class SubscriptionController extends BaseController {
    private subscriptionService: SubscriptionService;

    constructor() {
        super();
        this.subscriptionService = new SubscriptionService();
    }

    async subscribe(req: Request, res: Response) {
        try {
            this.validate(subscribeSchema, req.body);
            const { id: userId, email } = (req as any).user;
            const { planId } = req.body;
            const subscriptionResponse = await this.subscriptionService.initializeSubscriptionPayment(userId, planId, email, 'http://localhost:5173/success');

            this.success(res, subscriptionResponse.data.message, subscriptionResponse.status, subscriptionResponse.data.data);
        } catch (error: any) {
            this.error(res, error.message, error.status || 500);
        }
    }


    async verifySubscription(req: Request, res: Response) {
        const { reference } = req.params;
        const subscriptionResponse = await this.subscriptionService.verifySubscriptionPayment(reference);
        return this.success(res, 'Subscription verified successfully', 200, subscriptionResponse);
    }
}