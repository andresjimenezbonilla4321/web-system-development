import { z } from 'zod';

export const bookSchema = z.object({
  title: z.string().trim().min(1, 'title is required'),
  author: z.string().trim().min(1, 'author is required'),
  // integer that fits in a PostgreSQL integer column
  year: z.number().int().min(-2147483648).max(2147483647),
});
