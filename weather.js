const regions = [
  { name: 'Toshkent', lat: 41.2995, long: 69.2401 },
  { name: 'Samarqand', lat: 39.6542, long: 66.9597 },
  { name: 'Andijon', lat: 40.7821, long: 72.3442 },
  { name: "Farg'ona", lat: 40.3864, long: 71.7864 },
  { name: 'Buxoro', lat: 39.7681, long: 64.4556 },
  { name: 'Namangan', lat: 40.9983, long: 71.6726 },
  { name: 'Xiva', lat: 41.3783, long: 60.3639 },
  { name: 'Nukus', lat: 42.4531, long: 59.6103 },
];

const YANGILASH_SONIYA = 30;

function tavsif(kod) {
  if (kod === 0) return '☀️ Ochiq osmon';
  if (kod <= 2) return '🌤️ Qisman bulutli';
  if (kod === 3) return '☁️ Bulutli';
  if (kod <= 48) return '🌫️ Tumanli';
  if (kod <= 67) return "🌧️ Yomg'ir";
  if (kod <= 77) return '❄️ Qor';
  if (kod <= 82) return '🌧️ Jala';
  if (kod <= 86) return '🌨️ Qor';
  return '⛈️ Momaqaldiroq';
}

// API dan malumot olish
async function obHavoOl(shahar, signal, request = fetch) {
  const url =
    'https://api.open-meteo.com/v1/forecast' +
    '?latitude=' + shahar.lat +
    '&longitude=' + shahar.long +
    '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature';

  const javob = await request(url, { signal });
  if (!javob.ok) throw new Error('HTTP ' + javob.status);
  const data = await javob.json();
  const keys = ['temperature_2m', 'relative_humidity_2m', 'wind_speed_10m', 'weather_code', 'apparent_temperature'];
  if (!keys.every(key => Number.isFinite(data?.current?.[key]))) {
    throw new Error('Incomplete weather response');
  }
  return data.current;
}

module.exports = { regions, tavsif, obHavoOl, YANGILASH_SONIYA };
