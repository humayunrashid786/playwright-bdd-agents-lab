
const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../api/ApiClient');

test.describe('Reusable API Client Tests', () => {

  test('API007 - GET post using reusable client', async ({ request }) => {
    const apiClient = new ApiClient(request);

    const response = await apiClient.get('/posts/1');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.title).toBeTruthy();
  });

  test('API008 - POST using reusable client', async ({ request }) => {
    const apiClient = new ApiClient(request);

    const response = await apiClient.post('/posts', {
      title: 'Reusable API Client',
      body: 'Testing API architecture',
      userId: 1
    });

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.title).toBe('Reusable API Client');
  });

});
