import { test, expect } from '../src/fixtures';

test('API test set up', { tag: '@smoke' }, async ({ request }) => {
    const res = await request.get('/ping');
    expect(res.status()).toBe(201);
    // expect(res.ok()).toBeTruthy();
});