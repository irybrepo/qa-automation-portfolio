cat << 'EOF' > tests/api-users.spec.ts
import { test, expect } from '@playwright/test';

test.describe('REST API Users & Products Tests', () => {
  test('GET user details returns 200 and valid contract', async ({ request }) => {
    const response = await request.get('https://dummyjson.com');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.firstName).toBe('Emily');
    expect(typeof body.email).toBe('string');
    expect(typeof body.age).toBe('number');
  });

  test('POST login and create product with Bearer token', async ({ request }) => {
    // Step 1: Authenticate via API to get an access token
    const authResponse = await request.post('https://dummyjson.com', {
      data: {
        username: 'emilys',
        password: 'emilyspass',
      },
    });
    expect(authResponse.status()).toBe(200);

    const authBody = await authResponse.json();
    const token = authBody.accessToken;
    expect(token).toBeTruthy();

    // Step 2: Create a new product using the received Bearer token
    const createResponse = await request.post('https://dummyjson.com', {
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
EOF
