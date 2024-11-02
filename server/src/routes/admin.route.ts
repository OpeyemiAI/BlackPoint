import { Router } from 'express';
// import useWrapper from '../utils/wrapper';
import AdminController from '../controllers/admin.controller';
import { isAuthenticated } from '../middlewares/auth';

class AdminRoutes {
    router: Router;
    AdminController: AdminController;
    path: string;

    constructor() {
        this.router = Router();
        this.AdminController = new AdminController();
        this.path = '/admin';
        this.router.use(isAuthenticated);
        this.initializeRoutes();
    }

    initializeRoutes() {
        // this.router.get(`${this.path}/users`, this.AdminController.getUsers);
        // this.router.get(`${this.path}/users/:id`, this.AdminController.getUserById);
        // this.router.put(`${this.path}/users/:id`, this.AdminController.updateUser);
        // this.router.delete(`${this.path}/users/:id`, this.AdminController
    }
}

const adminRoutes = new AdminRoutes();
export default adminRoutes;
