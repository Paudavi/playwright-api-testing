import { test as base, expect } from '@playwright/test';
import { AuthClient } from '../clients/AuthClient';
import { BookingClient } from '../clients/BookingClient';
import { Booking, buildBooking } from '../data/bookingFactory';
import { env } from '../config/env';

type TestFixtures = {
    bookingApi: BookingClient;
    anonymousBookingApi: BookingClient;
    createdBooking: { id: number; data: Booking };
}

type WorkerFixtures = {
    authToken: string;
};

export const test = base.extend<TestFixtures, WorkerFixtures>({
    authToken: [
        async ({ playwright }, use) => {
            const ctx = await playwright.request.newContext({ baseURL: env.baseURL });
            const token = await new AuthClient(ctx).getToken();
            await ctx.dispose();
            await use(token);
        }, {
            scope: 'worker'
        }
    ],
    bookingApi: async ({ request, authToken }, use) => {
        await use(new BookingClient(request, authToken));
    },
    anonymousBookingApi: async ({ request }, use) => {
        await use(new BookingClient(request));
    },
    createdBooking: async ({ bookingApi }, use) => {
        const data = buildBooking();
        const res = await bookingApi.create(data);
        expect(res.ok(), 'setup: create booking').toBeTruthy();
        const { bookingid } = await res.json();

        await use({ id: bookingid, data });

        await bookingApi.delete(bookingid);
    }
})

export { expect };