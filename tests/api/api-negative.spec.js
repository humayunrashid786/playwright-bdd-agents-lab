
const { test, expect } = require('@playwright/test');

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('API Negative and Validation Tests', () => {

  test('API009 - Verify nonexistent post returns 404', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/posts/999999`);

    expect(response.status()).toBe(404);
  });

  test('API010 - Verify response content type', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/posts/1`);

    expect(response.status()).toBe(200);

    const contentType = response.headers()['content-type'];

    expect(contentType).toContain('application/json');
  });

  test('API011 - Verify API response time', async ({ request }) => {
    const startTime = Date.now();

    const response = await request.get(`${API_BASE_URL}/posts/1`);

    const responseTime = Date.now() - startTime;

    expect(response.status()).toBe(200);
    expect(responseTime).toBeLessThan(5000);

    console.log(`API response time: ${responseTime} ms`);
  });

});
