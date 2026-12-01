/**
 * API tests for https://reqres.in
 *
 * reqres.in now asks for a free API key (sign up at https://app.reqres.in).
 * The key is read from the REQRES_API_KEY environment variable and sent in
 * the x-api-key header. See README for how to set it.
 *
 * Every test checks the status code AND the response body shape/values.
 */
const { test, expect } = require('@playwright/test');

const headers = {
  'User-Agent': 'reqres-qa-tests/1.0',
  ...(process.env.REQRES_API_KEY ? { 'x-api-key': process.env.REQRES_API_KEY } : {}),
};

test.use({ baseURL: 'https://reqres.in', extraHTTPHeaders: headers });

test.describe('GET requests', () => {
  test('GET /api/users?page=2 returns a paginated list of users', async ({ request }) => {
    const res = await request.get('/api/users?page=2');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('application/json');

    const body = await res.json();
    expect(body.page).toBe(2);
    expect(body.per_page).toBe(6);
    expect(body.total).toBeGreaterThanOrEqual(12);
    expect(body.total_pages).toBeGreaterThanOrEqual(2);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data).toHaveLength(6);

    for (const user of body.data) {
      expect(user).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          email: expect.stringMatching(/^[^@\s]+@[^@\s]+$/),
          first_name: expect.any(String),
          last_name: expect.any(String),
          avatar: expect.stringMatching(/^https?:\/\//),
        })
      );
    }
  });

  test('GET /api/users/2 returns a single user', async ({ request }) => {
    const res = await request.get('/api/users/2');
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.data.id).toBe(2);
    expect(body.data.email).toBe('janet.weaver@reqres.in');
    expect(body.data.first_name).toBe('Janet');
    expect(body.data.last_name).toBe('Weaver');
    expect(body.data.avatar).toMatch(/^https?:\/\//);
  });
});

test.describe('POST / PUT / DELETE requests', () => {
  test('POST /api/users creates a user', async ({ request }) => {
    const payload = { name: 'morpheus', job: 'leader' };
    const res = await request.post('/api/users', { data: payload });
    expect(res.status()).toBe(201);

    const body = await res.json();
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body.id).toEqual(expect.any(String));
    expect(new Date(body.createdAt).toString()).not.toBe('Invalid Date');
  });

  test('PUT /api/users/2 updates a user', async ({ request }) => {
    const payload = { name: 'morpheus', job: 'zion resident' };
    const res = await request.put('/api/users/2', { data: payload });
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(new Date(body.updatedAt).toString()).not.toBe('Invalid Date');
  });

  test('DELETE /api/users/2 returns 204 with an empty body', async ({ request }) => {
    const res = await request.delete('/api/users/2');
    expect(res.status()).toBe(204);
    expect(await res.text()).toBe('');
  });

  test('POST /api/login with valid credentials returns a token', async ({ request }) => {
    const res = await request.post('/api/login', {
      data: { email: 'eve.holt@reqres.in', password: 'cityslicka' },
    });
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.token).toEqual(expect.any(String));
    expect(body.token.length).toBeGreaterThan(0);
  });
});

test.describe('Invalid / missing data', () => {
  test('POST /api/login without password returns 400 and an error', async ({ request }) => {
    const res = await request.post('/api/login', { data: { email: 'peter@klaven' } });
    expect(res.status()).toBe(400);

    const body = await res.json();
    expect(body.error).toBe('Missing password');
    expect(body.token).toBeUndefined();
  });

  test('POST /api/register without password returns 400 and an error', async ({ request }) => {
    const res = await request.post('/api/register', { data: { email: 'sydney@fife' } });
    expect(res.status()).toBe(400);

    const body = await res.json();
    expect(body.error).toBe('Missing password');
    expect(body.id).toBeUndefined();
  });

  test('POST /api/register with an empty body returns 400', async ({ request }) => {
    const res = await request.post('/api/register', { data: {} });
    expect(res.status()).toBe(400);

    const body = await res.json();
    expect(body.error).toEqual(expect.any(String));
  });
});

test.describe('Not found', () => {
  test('GET /api/users/23 returns 404 and an empty object', async ({ request }) => {
    const res = await request.get('/api/users/23');
    expect(res.status()).toBe(404);
    expect(await res.json()).toEqual({});
  });

  test('GET /api/unknown/23 returns 404', async ({ request }) => {
    const res = await request.get('/api/unknown/23');
    expect(res.status()).toBe(404);
    expect(await res.json()).toEqual({});
  });
});
