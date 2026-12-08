// schemas/userSchema.js
import { z } from 'zod';

export const userSchema = z.object({
  username: z.string().min(3, 'username must have at least 3 characters'),
  password: z.string().min(8, 'password must have at least 8 characters'),
});
