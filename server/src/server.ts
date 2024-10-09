import dotenv from 'dotenv';
dotenv.config();

import { Application } from './app';

const port = parseInt(process.env.PORT!);

const app = new Application(port);
app.start();
