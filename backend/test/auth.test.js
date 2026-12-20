// Needs PostgreSQL: set TEST_DATABASE_URL to an empty database you can wipe.
const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const { createPool, migrate } = require('../services/db');
const { normalizePhone } = require('../services/auth');
const { buildTestApp } = require('./helpers');

test('normalises Indian and international numbers', () => {
  assert.equal(normalizePhone('98765 43210'), '+919876543210');
  assert.equal(normalizePhone('09876543210'), '+919876543210');
  assert.equal(normalizePhone('+1 (415) 555-0100'), '+14155550100');
  assert.throws(() => normalizePhone('12345'), /valid mobile number/);
});

const url = process.env.TEST_DATABASE_URL;

test('phone sign-in and saved profiles', { skip: !url && 'TEST_DATABASE_URL is not set' }, async (t) => {
  const pool = createPool(url);
  t.after(() => pool.end());
  await pool.query('DROP SCHEMA public CASCADE; CREATE SCHEMA public;');
  await migrate(pool, () => {});

  const { app, sent } = buildTestApp({ pool });
  const codeFrom = (i) => /(\d{6})/.exec(sent[i].text)[1];

  await t.test('sends a code and enforces a resend cooldown', async () => {
    await request(app).post('/api/auth/otp/request').send({ phone: '9876543210' }).expect(200);
    assert.equal(sent[0].phone, '+919876543210');
    const res = await request(app).post('/api/auth/otp/request').send({ phone: '9876543210' }).expect(429);
    assert.match(res.body.error, /wait/);
  });

  let cookie;
  await t.test('rejects a wrong code, then signs in with the right one', async () => {
    const wrong = codeFrom(0) === '000000' ? '111111' : '000000';
    await request(app).post('/api/auth/otp/verify').send({ phone: '9876543210', code: wrong }).expect(400);
    const res = await request(app).post('/api/auth/otp/verify').send({ phone: '9876543210', code: codeFrom(0) }).expect(200);
    assert.equal(res.body.user.phone, '+919876543210');
    cookie = res.headers['set-cookie'][0];
    assert.match(cookie, /jm_session=.+HttpOnly/);
  });

  await t.test('a code works only once', async () => {
    await request(app).post('/api/auth/otp/verify').send({ phone: '9876543210', code: codeFrom(0) }).expect(400);
  });

  await t.test('locks the code after too many wrong attempts', async () => {
    await pool.query('UPDATE otp_codes SET created_at = created_at - interval \'1 minute\'');
    await request(app).post('/api/auth/otp/request').send({ phone: '9000000001' }).expect(200);
    const good = codeFrom(1);
    const wrong = good === '000000' ? '111111' : '000000';
    for (let i = 0; i < 5; i += 1) {
      await request(app).post('/api/auth/otp/verify').send({ phone: '9000000001', code: wrong }).expect(400);
    }
    await request(app).post('/api/auth/otp/verify').send({ phone: '9000000001', code: good }).expect(429);
  });

  await t.test('me returns the user and can set a name', async () => {
    await request(app).get('/api/auth/me').expect(401);
    await request(app).patch('/api/auth/me').set('Cookie', cookie).send({ name: 'Asha' }).expect(200);
    const res = await request(app).get('/api/auth/me').set('Cookie', cookie).expect(200);
    assert.equal(res.body.user.name, 'Asha');
  });

  await t.test('saved profiles belong to their owner', async () => {
    await request(app).get('/api/profiles').expect(401);
    const created = await request(app).post('/api/profiles').set('Cookie', cookie)
      .send({ name: 'Me', relation: 'Self', dob: '1995-05-15', tob: '10:30', pob: 'Delhi', lat: 28.6, lng: 77.2 })
      .expect(201);
    const { id } = created.body.profile;
    assert.equal(created.body.profile.dob, '1995-05-15');
    assert.equal(created.body.profile.tob, '10:30');
    assert.equal(created.body.profile.timezone, 'Asia/Kolkata');

    await request(app).put(`/api/profiles/${id}`).set('Cookie', cookie)
      .send({ name: 'Me again', dob: '1995-05-15', pob: 'Delhi' }).expect(200);
    const list = await request(app).get('/api/profiles').set('Cookie', cookie).expect(200);
    assert.equal(list.body.profiles.length, 1);
    assert.equal(list.body.profiles[0].name, 'Me again');
    assert.equal(list.body.profiles[0].tob, null);

    // A second user cannot see or delete the first user's profile.
    await pool.query('UPDATE otp_codes SET created_at = created_at - interval \'1 minute\'');
    await request(app).post('/api/auth/otp/request').send({ phone: '9111111111' }).expect(200);
    const other = await request(app).post('/api/auth/otp/verify').send({ phone: '9111111111', code: codeFrom(2) }).expect(200);
    const otherCookie = other.headers['set-cookie'][0];
    const otherList = await request(app).get('/api/profiles').set('Cookie', otherCookie).expect(200);
    assert.equal(otherList.body.profiles.length, 0);
    await request(app).delete(`/api/profiles/${id}`).set('Cookie', otherCookie).expect(404);

    await request(app).delete(`/api/profiles/${id}`).set('Cookie', cookie).expect(204);
    await request(app).delete('/api/profiles/not-a-uuid').set('Cookie', cookie).expect(400);
  });

  await t.test('logout clears the cookie', async () => {
    const res = await request(app).post('/api/auth/logout').expect(200);
    assert.match(res.headers['set-cookie'][0], /jm_session=;/);
  });
});
