import dotenv from 'dotenv';
dotenv.config();

import config from './config';
import { Application } from './app';

const port = parseInt(config.port);

const app = new Application(port);
app.start();
