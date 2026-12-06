import { test, expect } from '@playwright/test';
import {
  ProductsResponseContractSchema,
  ProductContractSchema,
  ErrorResponseSchema,
} from '../schemas/api.schemas';

test.describe('API Contract & Schema Validation', () => {
  const BASE_API_URL = 'https://dummyjson.com';
  const SLA_THRESHOLD_MS = 3000;

  test('GET /products - matches paginated JSON contract and SLA', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.get(`${BASE_API_URL}/products?limit=10`);
    const responseTime = Date.now() - startTime;

    // 1. Validate HTTP status and headers
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    // 2. Validate response time SLA
    expect(responseTime).toBeLessThan(SLA_THRESHOLD_MS);

    // 3. Validate JSON response against Zod contract schema
    const body = await response.json();
    const validation = ProductsResponseContractSchema.safeParse(body);

    if (!validation.success) {
      console.error('Contract validation errors:', validation.error.format());
    }

    expect(validation.success).toBe(true);
  });

  test('GET /products/1 - single resource matches contract schema', async ({ request }) => {
    const response = await request.get(`${BASE_API_URL}/products/1`);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    const validation = ProductContractSchema.safeParse(body);

    if (!validation.success) {
      console.error('Contract validation errors:', validation.error.format());
    }

    expect(validation.success).toBe(true);
  });

  test('GET /products/999999 - returns 404 with valid error contract', async ({ request }) => {
    const response = await request.get(`${BASE_API_URL}/products/999999`);

    expect(response.status()).toBe(404);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    const validation = ErrorResponseSchema.safeParse(body);

    expect(validation.success).toBe(true);
  });
});
