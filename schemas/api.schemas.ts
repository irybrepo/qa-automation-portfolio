import { z } from 'zod';

// Single item contract schema
export const ItemContractSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  price: z.number().nonnegative().optional(),
  category: z.string().optional(),
});

// List of items contract schema
export const ItemsListContractSchema = z.array(ItemContractSchema).min(1);

// Error response contract schema (for negative contract checks)
export const ErrorResponseSchema = z.object({
  message: z.string().min(1),
});
