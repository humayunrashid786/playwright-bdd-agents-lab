
const { test, expect } = require('@playwright/test');

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('API Automation Tests', () => {

  test('API001 - Verify GET request for posts', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/posts/1`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.userId).toBe(1);
    expect(responseBody.title).toBeTruthy();
  });

  test('API002 - Verify GET request for users', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/users/1`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.name).toBeTruthy();
    expect(responseBody.email).toContain('@');
  });

});
