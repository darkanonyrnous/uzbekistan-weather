const test = require('node:test');
const assert = require('node:assert/strict');
const { regions, tavsif, obHavoOl } = require('./weather');

test('eight unique cities, starting with Toshkent', () => {
  assert.equal(new Set(regions.map(city => city.name)).size, 8);
  assert.equal(regions[0].name, 'Toshkent');
});

test('condition labels in Uzbek', () => {
  assert.match(tavsif(0), /Ochiq osmon/);
  assert.match(tavsif(3), /Bulutli/);
  assert.match(tavsif(71), /Qor/);
});

test('uses the selected coordinates and requests all measurements', async () => {
  const city = regions[1];
  const current = { temperature_2m: 0, relative_humidity_2m: 38, wind_speed_10m: 9, weather_code: 3, apparent_temperature: -2 };
  const result = await obHavoOl(city, undefined, async url => {
    const params = new URL(url).searchParams;
    assert.equal(params.get('latitude'), String(city.lat));
    assert.equal(params.get('longitude'), String(city.long));
    assert.deepEqual(params.get('current').split(',').sort(), Object.keys(current).sort());
    return { ok: true, json: async () => ({ current }) };
  });
  assert.deepEqual(result, current);
});

test('rejects HTTP errors and incomplete measurements', async () => {
  await assert.rejects(obHavoOl(regions[0], undefined, async () => ({ ok: false, status: 503 })), /503/);
  await assert.rejects(obHavoOl(regions[0], undefined, async () => ({ ok: true, json: async () => ({}) })), /Incomplete/);
});
