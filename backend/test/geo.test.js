const test = require('node:test');
const assert = require('node:assert/strict');
const { localDatetime, timezoneFor } = require('../services/geo');

test('uses the offset in force at the birth place on that date', () => {
  assert.equal(localDatetime('1995-05-15', '10:30', 'Asia/Kolkata'), '1995-05-15T10:30:00+05:30');
  assert.equal(localDatetime('1995-07-15', '10:30', 'America/New_York'), '1995-07-15T10:30:00-04:00');
  assert.equal(localDatetime('1995-01-15', '10:30', 'America/New_York'), '1995-01-15T10:30:00-05:00');
  assert.equal(localDatetime('2000-06-01', '23:59', 'Asia/Kathmandu'), '2000-06-01T23:59:00+05:45');
});

test('handles historical offsets such as Indian war time', () => {
  assert.equal(localDatetime('1943-01-15', '10:30', 'Asia/Kolkata'), '1943-01-15T10:30:00+06:30');
});

test('finds the time zone from coordinates', () => {
  assert.equal(timezoneFor(28.6139, 77.209), 'Asia/Kolkata');
  assert.equal(timezoneFor(51.5072, -0.1276), 'Europe/London');
});
