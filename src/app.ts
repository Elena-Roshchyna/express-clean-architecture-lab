import cors from 'cors';
import express from 'express';

import { apiKeyMiddleware } from './presentation/middlewares/api-key.middleware.js';
import { errorMiddleware } from './presentation/middlewares/error.middleware.js';
import { loggerMiddleware } from './presentation/middlewares/logger.middleware.js';
import { notFoundMiddleware } from './presentation/middlewares/not-found.middleware.js';

import { requestIdMiddleware } from './presentation/middlewares/request-id.middleware.js';
import { requestTimeMiddleware } from './presentation/middlewares/request-time.middleware.js';
import { tasksRouter } from './presentation/routes/tasks.routes.js';

export const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());


app.use(loggerMiddleware);
app.use(requestTimeMiddleware);
app.use(requestIdMiddleware);


app.get('/', (_req, res) => {
  res.status(200).json({ message: 'Express API работает' });
});

app.use('/api/tasks', apiKeyMiddleware, tasksRouter);

app.use(notFoundMiddleware);
app.use(errorMiddleware);
