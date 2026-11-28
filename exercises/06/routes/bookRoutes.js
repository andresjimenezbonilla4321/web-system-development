// routes/bookRoutes.js
import { Router } from 'express';
import {
  createBook,
  deleteBook,
  getBookById,
  getBooks,
} from '../controllers/bookController.js';

const bookRouter = Router();

bookRouter.get('/', getBooks);
bookRouter.post('/', createBook);
bookRouter.get('/:id', getBookById);
bookRouter.delete('/:id', deleteBook);

export default bookRouter;
