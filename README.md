# Uzbekistan Weather

Check current conditions in eight cities across Uzbekistan. The React Native app opens on Toshkent and shows the selected city's temperature, feels-like temperature, humidity, wind speed and a short description in Uzbek.

**Cities** · Toshkent · Samarqand · Andijon · Farg‘ona · Buxoro · Namangan · Xiva · Nukus

## Run locally

Use Node.js 22.13+ on the 22.x line and npm.

```sh
git clone https://github.com/darkanonyrnous/uzbekistan-weather.git
cd uzbekistan-weather
npm ci
npm test
npm start
```

Scan the QR code with a compatible Expo Go app or press **a** to launch a configured Android emulator. Weather updates require internet access.

## How it works

- [App.js](App.js) handles city selection, refreshes every 30 seconds and cancels outdated requests. Tap **Yangilash** to refresh manually.
- [weather.js](weather.js) supplies fixed coordinates, maps weather codes to Uzbek descriptions and validates responses from [Open-Meteo](https://open-meteo.com/). The app does not request device location.
- [weather.test.js](weather.test.js) uses Node's built-in test runner and simulated API responses. It covers city selection data, condition labels, coordinates, missing fields and HTTP failures.

The timestamp shows the last successful refresh on the device. Repeated requests can return the same reading.

Weather data by [Open-Meteo](https://open-meteo.com/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
