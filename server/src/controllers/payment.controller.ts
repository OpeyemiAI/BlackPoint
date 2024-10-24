import { Request, Response } from "express";
import PaymentService from "../services/payment.service";
import BaseController from "./base.controller";

export default class PaymentController extends BaseController {
    private paymentService: PaymentService;

    constructor() {
        super();
        this.paymentService = new PaymentService();
    }

    async initPayment(req: Request, res: Response) {
        try {
            const { amount, email } = req.body;
            const paymentResponse = await this.paymentService.initializePayment(email, amount, 'http://localhost:5173/success');
            console.log("Payment response", paymentResponse.data)

            this.success(res, paymentResponse.data.message, paymentResponse.status, paymentResponse.data.data);
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }


    async verifyPayment(req: Request, res: Response) {
        try {
            const { reference } = req.params;
            const paymentResponse = await this.paymentService.verifyPayment(reference);
            this.success(res, 'Payment verified successfully', paymentResponse);
        } catch (error: any) {
            this.error(res, error.message, 500);
        }
    }
}