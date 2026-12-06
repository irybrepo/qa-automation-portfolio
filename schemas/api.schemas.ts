import { z } from 'zod';

// Single product contract schema (DummyJSON structure)
export const ProductContractSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  description: z.string().min(1),
  price: z.number().nonnegative(),
  category: z.string().min(1),
  stock: z.number().int().nonnegative(),
});

// Paginated products list contract schema
export const ProductsResponseContractSchema = z.object({
  products: z.array(ProductContractSchema).min(1),
  total: z.number().int().nonnegative(),
  skip: z.number().int().nonnegative(),
  limit: z.number().int().positive(),
});

// Error response contract schema (for negative contract checks)
export const ErrorResponseSchema = z.object({
  message: z.string().min(1),
});