import { z } from 'zod';

export const userSchema = z.object({
  username: z.string().trim().min(3, 'username must have at least 3 characters'),
  password: z
    .string()
    .min(8, 'password must have at least 8 characters')
    .regex(/[a-z]/, 'password must contain a lowercase letter')
    .regex(/[A-Z]/, 'password must contain an uppercase letter')
    .regex(/[0-9]/, 'password must contain a number'),
});