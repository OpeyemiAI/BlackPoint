import express, { Express, Router } from 'express';
import http from 'http';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import passport from 'passport';
import { routes } from './routes';
import { connectDB } from './config/database';
import { errorHandler } from './middlewares/error.handler';
import SocketIOService from './services/socketio.service';
import config from './config';

export class Application {
  private app: Express;
  private server: http.Server;
  private port: number;

  constructor(port: number) {
    this.app = express();
    this.port = port;
    this.server = http.createServer(this.app);
    this.initializeMiddlewares();
    this.initializeRoutes();

    new SocketIOService(this.server)
  }

  private initializeMiddlewares(): void {
    const corsOptions = {
      origin: config.frontendUrl,
      credentials: true,
      optionsSuccessStatus: 200,
    };
    this.app.use(cookieParser());
    this.app.use(cors(corsOptions));
    this.app.use(morgan('dev'));
    this.app.use(express.json());
    this.app.use(passport.initialize());
  }

  private initializeRoutes(): void {
    this.app.get('/', (req, res) => {
      res.send('Welcome to Blackpoint API');
    });

    routes.forEach((route: Router) => this.app.use('/api', route));

    this.app.use(errorHandler);

    this.app.all('*', (req, res) => {
      res.status(404).json({ success: false, message: 'Route not found' });
    });
  }

  private listen(): void {
    this.server.listen(this.port, () => {
      console.log(`Server started on port ${this.port}`);
    });

    this.server.on('error', (error: NodeJS.ErrnoException) => {
      console.error(`Error occurred: ${error.message}`);
      process.exit(1);
    });
  }

  public async start() {
    await connectDB();
    this.listen();
  }
}
