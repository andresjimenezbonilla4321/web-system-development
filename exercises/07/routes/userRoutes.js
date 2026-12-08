// routes/userRoutes.js
import { Router } from 'express';
import { signUp, login, getProfile } from '../controllers/userController.js';
import { tokenExtractor } from '../middlewares/authMiddleware.js';

const userRouter = Router();

userRouter.post('/signup', signUp);
userRouter.post('/login', login);
userRouter.get('/profile', tokenExtractor, getProfile);

export default userRouter;
