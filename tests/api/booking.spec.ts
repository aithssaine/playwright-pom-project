import { test, expect } from '../../src/fixtures/fixtures';
import { Booking } from '../../src/api/BookingApi';
import { SharedState } from '../../src/utils/sharedState';

// Les tests s'enchaînent : chacun utilise ce que le précédent a produit.
test.describe.configure({ mode: 'serial' });

const booking: Booking = {
  firstname: 'Jean',
  lastname: 'Dupont',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2026-12-01', checkout: '2026-12-05' },
  additionalneeds: 'Breakfast',
};

test('Scénario 3 : créer une réservation (produit bookingId)', async ({ bookingApi }) => {
  const response = await bookingApi.create(booking);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.bookingid).toBeTruthy();
  SharedState.set('bookingId', body.bookingid); // produit pour les scénarios suivants
});

test('Scénario 4 : modifier la réservation avec le token (consomme token + bookingId)', async ({ bookingApi, authToken }) => {
  const id = SharedState.get('bookingId');
  const response = await bookingApi.update(id, { ...booking, firstname: 'Pierre', totalprice: 200 }, authToken);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.firstname).toBe('Pierre');
  expect(body.totalprice).toBe(200);
});

test('Scénario 5 : refuser la modification avec un token invalide', async ({ bookingApi }) => {
  const id = SharedState.get('bookingId');
  const response = await bookingApi.update(id, booking, 'token-invalide');
  expect(response.status()).toBe(403);
});

test('Scénario 6 : supprimer la réservation avec le token', async ({ bookingApi, authToken }) => {
  const id = SharedState.get('bookingId');
  const response = await bookingApi.delete(id, authToken);
  expect(response.status()).toBe(201);
  SharedState.remove('bookingId');

  const check = await bookingApi.getById(id);
  expect(check.status()).toBe(404);
});
