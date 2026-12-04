import { z } from 'zod';

export const taskSchema = z.object({
  title: z.string().trim().min(1, 'title is required').max(255, 'title is too long'),
  description: z.string().trim().optional().default(''),
  completed: z.boolean().optional().default(false),
});