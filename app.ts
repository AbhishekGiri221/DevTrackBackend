import express from "express";
import cors from 'cors';
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./src/config/env.ts";


export function createApp(){
  const app = express();

  app.use(helmet());
  app.use(morgan('dev'));
  app.use(express.json(
    {
        limit: '100kb'
    }
  ));
  app.use(cors({origin: env.CLIENT_URL}))

  return app;
}
