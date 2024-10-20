import { Request, Response } from "express";
import BaseController from "./base.controller";
import SubscriptionService from "../services/subscription.service";

export default class SubscriptionController extends BaseController {
    private subscriptionService: SubscriptionService;

    constructor() {
        super();
        this.subscriptionService = new SubscriptionService();
    }

    async subscribe(req: Request, res: Response) {
        try {
            const userId = (req as any).user.id;
            const { plan, email } = req.body;
            const subscriptionResponse = await this.subscriptionService.initializeSubscriptionPayment(userId, plan, email, 'http://localhost:5173/success');
            console.log("Subscription response", subscriptionResponse.data)

            this.success(res, subscriptionResponse.data.message, subscriptionResponse.status, subscriptionResponse.data.data);
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }


    async verifySubscription(req: Request, res: Response) {
        try {
            const { reference } = req.params;
            const subscriptionResponse = await this.subscriptionService.verifySubscriptionPayment(reference);
            this.success(res, 'Subscription verified successfully', 200, subscriptionResponse);
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }
}