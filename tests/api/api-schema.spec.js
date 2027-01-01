
const { test, expect } = require('@playwright/test');
const { postSchema } = require('../../schemas/postSchema');

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

test('API006 - Validate post response schema', async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/posts/1`);

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  const validation = postSchema.safeParse(responseBody);

  expect(
    validation.success,
    JSON.stringify(validation.error?.issues, null, 2)
  ).toBe(true);
});
