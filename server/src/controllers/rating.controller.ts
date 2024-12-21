import { Request, Response } from 'express';
import BaseController from './base.controller';
import RatingService from '../services/rating.service';
import { ratingSchema, ratingSchemaPartial } from '../validation/rating.schema';

export default class RatingController extends BaseController {
  private ratingService: RatingService;

  constructor() {
    super();
    this.ratingService = new RatingService();
  }

  async getRatings(req: Request, res: Response): Promise<any> {
    const { page = 1, limit = undefined } = req.query;

    const ratings = await this.ratingService.getRatings(
      Number(page),
      limit ? Number(limit) : undefined
    );
    this.success(res, 'Successfully retrieved ratings', 200, ratings);
  }

  async getRating(req: Request, res: Response): Promise<any> {
    const rating = await this.ratingService.getRatingById((req as any).params.id);

    if (!rating) {
      return this.error(res, 'Rating not found', 404);
    }
    this.success(res, 'Successfully retrieved rating', 200, rating);
  }

  async createRating(req: Request, res: Response): Promise<any> {
    this.validate(ratingSchema, req.body);

    const rating = await this.ratingService.createRating((req as any).user.id, req.body);
    this.success(res, 'Rating created', 201, rating);
  }

  //   async updateRating(req: Request, res: Response): Promise<any> {
  //     const {
  //       params: { id },
  //     } = req;
  //     this.validate(ratingSchemaPartial, req.body);

  //     const rating = await this.ratingService.updateRating(id, req.body);
  //     this.success(res, 'Rating updated', 200, rating);
  //   }

  async deleteRating(req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    await this.ratingService.deleteRating(id);
    this.success(res, 'Rating deleted successfully', 204);
  }
}
