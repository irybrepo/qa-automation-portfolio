import { test, expect } from '@playwright/test';

const API_BASE = ['https://dummyjson', 'com'].join('.');

test.describe('REST API Users & Products Tests', () => {
  test('GET user details returns 200 and valid contract', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users/1`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.firstName).toBe('Emily');
    expect(typeof body.email).toBe('string');
    expect(typeof body.age).toBe('number');
  });

  test('POST login and create product with Bearer token', async ({ request }) => {
    const authResponse = await request.post(`${API_BASE}/auth/login`, {
      data: {
        username: 'emilys',
        password: 'emilyspass',
      },
    });
    expect(authResponse.status()).toBe(200);

    const authBody = await authResponse.json();
    const token = authBody.accessToken;
    expect(token).toBeTruthy();

    const createResponse = await request.post(`${API_BASE}/products/add`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        title: 'QA Automation Handbook 2026',
        price: 49,
      },
    });
    expect(createResponse.status()).toBe(201);

    const productBody = await createResponse.json();
    expect(productBody.title).toBe('QA Automation Handbook 2026');
    expect(typeof productBody.id).toBe('number');
    expect(typeof productBody.price).toBe('number');
  });
});
