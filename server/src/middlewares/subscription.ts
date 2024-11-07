import { NextFunction, Request, Response } from "express";
import { HttpError } from "./error.handler";
import { UserModel } from "../models/users";
import { TradeModel } from "../models/trades";
import { SUBSCRIPTION_STATUS, SUBSCRIPTION_TYPE } from "../interfaces";

export const checkSubscription = async (req: Request, res: Response, next: NextFunction) => {
    const userId = (req as any).user?.id;

    if (!userId) throw new HttpError('Unauthorized', 401);

    try {
        const user = await UserModel.findById(userId).populate<{ subscription: { status: string; type: string } }>('subscription');
        if (!user) throw new HttpError('User not found', 404);

        const subscription = user.subscription;
        if (!subscription) throw new HttpError('Subscription not found', 404);

        const { status, type } = subscription;

        // If the user is on a free trial, limit to a maximum of 3 trades
        if (type === SUBSCRIPTION_TYPE.TRIAL && status === SUBSCRIPTION_STATUS.ACTIVE) {
            const userTradeCount = await TradeModel.countDocuments({ postedBy: userId });
            if (userTradeCount >= 3) {
                return next(new HttpError('Free trial users can post a maximum of 3 trades', 403));
            }
        } else if (status !== SUBSCRIPTION_STATUS.ACTIVE) {
            // Restrict posting if the subscription is not active
            return next(new HttpError('Active subscription required to post trades', 403));
        }

        next();
    } catch (error) {
        next(error)
    }
}