import { test, expect } from '@playwright/test';
import { ItemsListContractSchema, ItemContractSchema } from '../schemas/api.schemas';

test.describe('API Contract & Schema Validation', () => {
  // Replace with your actual API base URL if needed
  const BASE_API_URL = 'https://fakestoreapi.com';
  const SLA_THRESHOLD_MS = 3000;

  test('GET /products - matches strict JSON contract and SLA', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.get(`${BASE_API_URL}/products`);
    const responseTime = Date.now() - startTime;

    // 1. Validate HTTP status and headers
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    // 2. Validate response time SLA
    expect(responseTime).toBeLessThan(SLA_THRESHOLD_MS);

    // 3. Validate JSON response against Zod contract schema
    const body = await response.json();
    const validation = ItemsListContractSchema.safeParse(body);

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
    const validation = ItemContractSchema.safeParse(body);

    if (!validation.success) {
      console.error('Contract validation errors:', validation.error.format());
    }

    expect(validation.success).toBe(true);
  });
});
