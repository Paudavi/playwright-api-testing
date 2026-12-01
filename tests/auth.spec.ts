import { test, expect } from '../src/fixtures';
import { AuthClient } from '../src/clients/AuthClient'
import { env } from '../src/config/env'


test.describe('Auth scenarios', () => {

    test('Valid credentials', async ({ request }) => {
        const auth = new AuthClient(request);
        const res = await auth.createToken(env.user, env.password);
        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(body.token).toBeTruthy();
    });

    test('Invalid credentials', async ({ request }) => {
        const auth = new AuthClient(request);
        const res = await auth.createToken(env.user, 'invalid password');
        // Known bug: returns 200 instead of 401 for invalid credentials    
        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(body.reason).toBe('Bad credentials');
        expect(body.token).toBeUndefined();
    });
})
