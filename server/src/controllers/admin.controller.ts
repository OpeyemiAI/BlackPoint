import AuthService from '../services/auth.service';
import BaseController from './base.controller';


export default class AdminController extends BaseController {
  private authService: AuthService;

  constructor() {
    super();
    this.authService = new AuthService();
  }

}
