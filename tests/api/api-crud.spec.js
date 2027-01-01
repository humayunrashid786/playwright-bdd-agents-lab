
const { test, expect } = require('@playwright/test');

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('API CRUD Operations', () => {

  test('API003 - Create a post using POST', async ({ request }) => {
    const response = await request.post(`${API_BASE_URL}/posts`, {
      data: {
        title: 'Playwright API Automation',
        body: 'Testing POST request',
        userId: 1
      }
    });

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.title).toBe('Playwright API Automation');
    expect(responseBody.body).toBe('Testing POST request');
    expect(responseBody.userId).toBe(1);
    expect(responseBody.id).toBeTruthy();
  });

  test('API004 - Update a post using PUT', async ({ request }) => {
    const response = await request.put(`${API_BASE_URL}/posts/1`, {
      data: {
        id: 1,
        title: 'Updated Playwright Post',
        body: 'Testing PUT request',
        userId: 1
      }
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe('Updated Playwright Post');
  });

  test('API005 - Delete a post using DELETE', async ({ request }) => {
    const response = await request.delete(`${API_BASE_URL}/posts/1`);

    expect(response.status()).toBe(200);
  });

});
