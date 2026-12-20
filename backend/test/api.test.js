const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const { buildTestApp } = require('./helpers');
const { AppError } = require('../lib/errors');

const birth = { name: 'Asha', dob: '1995-05-15', tob: '10:30', pob: 'New Delhi' };

test('birth chart returns the computed chart', async () => {
  const { app } = buildTestApp();
  const res = await request(app).post('/api/birth-chart').send(birth).expect(200);
  assert.equal(res.body.astrology.ascendant.sign, 'Leo');
  assert.equal(res.body.astrology.birth.timezone, 'Asia/Kolkata');
});

test('rejects bad birth details with a readable message', async () => {
  const { app } = buildTestApp();
  let res = await request(app).post('/api/birth-chart').send({ ...birth, dob: '1995-02-30' }).expect(400);
  assert.match(res.body.error, /not a valid date/);
  res = await request(app).post('/api/birth-chart').send({ dob: '1995-05-15' }).expect(400);
  assert.match(res.body.error, /Place of birth is required/);
  res = await request(app).post('/api/birth-chart').send({ ...birth, dob: '2999-01-01' }).expect(400);
  assert.match(res.body.error, /future/);
  res = await request(app).post('/api/predictions').send({ ...birth, name: '' }).expect(400);
  assert.match(res.body.error, /Name is required/);
});

test('accepts coordinates instead of a place name', async () => {
  const { app } = buildTestApp();
  await request(app).post('/api/birth-chart').send({ dob: '1995-05-15', tob: '10:30', lat: 19.07, lng: 72.87 }).expect(200);
});

test('passes chart service failures to the user instead of fake data', async () => {
  const { app } = buildTestApp({
    kundli: async () => { throw new AppError(502, 'The chart service is unavailable right now.'); },
  });
  const res = await request(app).post('/api/birth-chart').send(birth).expect(502);
  assert.match(res.body.error, /chart service is unavailable/);
});

test('hides unexpected errors behind a generic message', async () => {
  const { app } = buildTestApp({ kundli: async () => { throw new Error('secret internals'); } });
  const original = console.error;
  console.error = () => {};
  try {
    const res = await request(app).post('/api/birth-chart').send(birth).expect(500);
    assert.doesNotMatch(res.body.error, /secret/);
  } finally {
    console.error = original;
  }
});

test('matchmaking needs both people', async () => {
  const { app } = buildTestApp();
  await request(app).post('/api/matchmaking').send({ person1: birth }).expect(400);
  const res = await request(app).post('/api/matchmaking').send({ person1: birth, person2: { ...birth, name: 'Ravi' } }).expect(200);
  assert.equal(typeof res.body.score, 'number');
});

test('analyze accepts a partner with only name and date', async () => {
  const { app } = buildTestApp();
  const res = await request(app).post('/api/analyze').send({ person1: birth, person2: { name: 'Ravi', dob: '1994-01-02' } }).expect(200);
  assert.equal(typeof res.body.compatibility.score, 'number');
});

test('numerology works without birth place', async () => {
  const { app } = buildTestApp();
  const res = await request(app).post('/api/numerology').send({ name: 'Asha', dob: '1995-05-15' }).expect(200);
  assert.equal(res.body.mulyank, 6);
});

test('place search needs at least 3 letters', async () => {
  const { app } = buildTestApp();
  await request(app).get('/api/places?q=de').expect(400);
  const res = await request(app).get('/api/places?q=delhi').expect(200);
  assert.equal(res.body.places[0].name, 'New Delhi, India');
});

test('palm reading needs an image', async () => {
  const { app } = buildTestApp();
  await request(app).post('/api/palm-reading').send({}).expect(400);
});

test('rate limits AI endpoints', async () => {
  const { app } = buildTestApp({ rateLimit: true });
  for (let i = 0; i < 10; i += 1) await request(app).post('/api/predictions').send(birth).expect(200);
  const res = await request(app).post('/api/predictions').send(birth).expect(429);
  assert.match(res.body.error, /wait a few minutes/);
});

test('account endpoints explain when no database is configured', async () => {
  const { app } = buildTestApp();
  const res = await request(app).post('/api/auth/otp/request').send({ phone: '9876543210' }).expect(503);
  assert.match(res.body.error, /database is not configured/);
});

test('unknown API paths return 404 JSON', async () => {
  const { app } = buildTestApp();
  await request(app).get('/api/nope').expect(404);
});
