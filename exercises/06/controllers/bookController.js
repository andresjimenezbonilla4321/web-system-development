import bookModel from '../models/bookModel.js';
import { bookSchema } from '../db/bookSchema.js';

// Returns the id as a number, or null if it is not a valid id (e.g. /books/abc)
function parseId(rawId) {
  const id = Number(rawId);
  if (!/^\d+$/.test(rawId) || id < 1 || id > 2147483647) {
    return null;
  }
  return id;
}

export async function getBooks(request, response) {
  try {
    const books = await bookModel.getBooks();
    response.json(books);
  } catch (err) {
    console.error(err);
    response.status(500).json({ error: 'Internal server error' });
  }
}

export async function getBookById(request, response) {
  try {
    const id = parseId(request.params.id);
    if (id === null) {
      return response.status(400).json({ error: 'malformatted id' });
    }
    const book = await bookModel.getBookById(id);
    if (!book) {
      return response.status(404).json({ error: 'book not found' });
    }
    response.json(book);
  } catch (err) {
    console.error(err);
    response.status(500).json({ error: 'Internal server error' });
  }
}

export async function createBook(request, response) {
  try {
    const result = bookSchema.safeParse(request.body);
    if (result.error) {
      return response.status(400).json(result.error.issues);
    }
    const newBook = await bookModel.createBook(result.data);
    response.status(201).json(newBook);
  } catch (err) {
    console.error(err);
    response.status(500).json({ error: 'Internal server error' });
  }
}

export async function deleteBook(request, response) {
  try {
    const id = parseId(request.params.id);
    if (id === null) {
      return response.status(400).json({ error: 'malformatted id' });
    }
    const deleted = await bookModel.deleteBook(id);
    if (!deleted) {
      return response.status(404).json({ error: 'book not found' });
    }
    response.status(204).end();
  } catch (err) {
    console.error(err);
    response.status(500).json({ error: 'Internal server error' });
  }
}
