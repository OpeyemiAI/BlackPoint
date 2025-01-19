import dotenv from 'dotenv';
dotenv.config();

import { Application } from './app';

const app = new Application();
app.start();
