import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';
import { JsonStore } from '../src/db/store.js';

test('Morent Backend API Tests', async (t) => {
  // Ensure fresh test data
  JsonStore.reset();

  let server;
  const PORT = 5099;

  await t.test('Start test server', () => {
    return new Promise((resolve) => {
      server = app.listen(PORT, resolve);
    });
  });

  const BASE = `http://localhost:${PORT}`;

  await t.test('POST /api/auth/login with valid credentials', async () => {
    const res = await fetch(`${BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'customer@morent.com', password: 'password123' })
    });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.ok(data.token);
    assert.equal(data.user.email, 'customer@morent.com');
  });

  await t.test('GET /api/vehicles list', async () => {
    const res = await fetch(`${BASE}/api/vehicles`);
    assert.equal(res.status, 200);
    const cars = await res.json();
    assert.ok(Array.isArray(cars));
    assert.ok(cars.length > 0);
  });

  await t.test('POST /api/orders create booking', async () => {
    const res = await fetch(`${BASE}/api/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer u-customer-1'
      },
      body: JSON.stringify({
        vehicleId: 'v-1',
        pickupLocation: 'TP. Hồ Chí Minh',
        pickupDate: '2026-10-01',
        dropoffLocation: 'TP. Hồ Chí Minh',
        dropoffDate: '2026-10-03'
      })
    });
    assert.equal(res.status, 201);
    const order = await res.json();
    assert.equal(order.vehicleId, 'v-1');
    assert.equal(order.customerId, 'u-customer-1');
  });

  await t.test('Close test server', () => {
    return new Promise((resolve) => {
      server.close(resolve);
    });
  });
});
