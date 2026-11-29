import { test, expect } from '@playwright/test';

test.describe('Users API Tests', () => {
  test('Get user details by ID', async ({ request }) => {
    const apiBase = 'https://dummyjson.com';
    const response = await request.get(`${apiBase}/users/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.firstName).toBe('Emily');
  });
});
