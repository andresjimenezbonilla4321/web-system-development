import express from 'express';
import cors from 'cors';
import { requestLogger } from './middlewares/requestLoggerMiddleware.js';
import { unknownEndpoint } from './middlewares/unknownEndpointMiddleware.js';
import { errorHandler } from './middlewares/errorHandlerMiddleware.js';
import userRouter from './routes/userRoutes.js';
import taskRouter from './routes/taskRoutes.js';
 

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());
app.use(requestLogger);

app.use('/api/users', userRouter);
app.use('/api/tasks', taskRouter);

app.use(unknownEndpoint);
app.use(errorHandler);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});