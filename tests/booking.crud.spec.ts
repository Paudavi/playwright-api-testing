import { buildBooking } from '../src/data/bookingFactory';
import { test, expect } from '../src/fixtures';
import { bookingSchema, createBookingResponseSchema } from '../src/schemas/booking.schema';

test.describe('Booking CRUD', () => {

    test('creates a booking', { tag: '@smoke' }, async ({ bookingApi }) => {
        const data = buildBooking();

        const res = await bookingApi.create(data);

        expect(res.status()).toBe(200);
        const body = createBookingResponseSchema.parse(await res.json());
        expect(body.booking).toEqual(data);

        await bookingApi.delete(body.bookingid);
    });

    test('gets booking by the id', async ({ bookingApi, createdBooking }) => {
        const res = await bookingApi.get(createdBooking.id);

        expect(res.status()).toBe(200);
        const body = bookingSchema.parse(await res.json());
        expect(body).toEqual(createdBooking.data);

    });
});

test.describe('Booking authorization', () => {
    test('rejects update without token', async ({ anonymousBookingApi, createdBooking }) => {
        const res = await anonymousBookingApi.update(createdBooking.id, buildBooking());
        expect(res.status()).toBe(403);
    });
});