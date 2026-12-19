import { StatusBar } from 'expo-status-bar';
import { useEffect, useState, useRef } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const { regions, tavsif, obHavoOl, YANGILASH_SONIYA } = require('./weather');

export default function App() {
  const [tanlangan, setTanlangan] = useState(regions[0]); // bosilgan shahar
  const [havo, setHavo] = useState(null); // ob-havo ma'lumoti
  const [yuklanmoqda, setYuklanmoqda] = useState(false);
  const [xato, setXato] = useState('');
  const [vaqt, setVaqt] = useState(''); // oxirgi yangilangan vaqt

  const active = useRef(null);

  async function yukla() {
    active.current?.abort();
    const controller = new AbortController();
    active.current = controller;
    setYuklanmoqda(true);
    setXato('');
    try {
      const result = await obHavoOl(tanlangan, controller.signal);
      if (controller.signal.aborted) return;
      setHavo({ ...result, city: tanlangan.name });
      setVaqt(new Date().toLocaleTimeString());
    } catch {
      if (!controller.signal.aborted) setXato("Ma'lumot kelmadi. Qayta urinib ko'ring.");
    } finally {
      if (!controller.signal.aborted) setYuklanmoqda(false);
    }
  }

  useEffect(() => {
    yukla();
    const timer = setInterval(yukla, YANGILASH_SONIYA * 1000);
    return () => {
      clearInterval(timer);
      active.current?.abort();
    };
  }, [tanlangan]);

  const sameCity = havo?.city === tanlangan.name;
  return (
    <View style={styles.container}>
      <Text style={styles.sarlavha}>Uzbekistan Weather</Text>

      {/* Shahar tugmalari */}
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tugmalar}>
          {regions.map((shahar) => (
            <Pressable
              key={shahar.name}
              onPress={() => setTanlangan(shahar)}
              style={[styles.tugma, tanlangan.name === shahar.name && styles.tugmaFaol]}
            >
              <Text style={[styles.tugmaMatn, tanlangan.name === shahar.name && styles.tugmaMatnFaol]}>
                {shahar.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Ob-havo kartasi */}
      <View style={styles.karta}>
        <Text style={styles.shahar}>{tanlangan.name}</Text>

        {xato ? <Text style={styles.xato}>{xato}</Text> : null}

        {sameCity ? (
          <>
            <Text style={styles.harorat}>{Math.round(havo.temperature_2m)}°C</Text>
            <Text style={styles.matn}>{tavsif(havo.weather_code)}</Text>
            <Text style={styles.kichik}>Seziladi: {Math.round(havo.apparent_temperature)}°C</Text>
            <Text style={styles.kichik}>💧 Namlik: {havo.relative_humidity_2m}%</Text>
            <Text style={styles.kichik}>💨 Shamol: {Math.round(havo.wind_speed_10m)} km/soat</Text>
          </>
        ) : xato ? null : (
          <ActivityIndicator size="large" color="#fff" />
        )}

        <Text style={styles.vaqt}>
          {yuklanmoqda ? 'Yangilanmoqda...' : sameCity ? 'Yangilandi: ' + vaqt : ''}
        </Text>

        <Pressable style={styles.yangilaTugma} onPress={yukla} disabled={yuklanmoqda}>
          <Text style={styles.yangilaMatn}>🔄 Yangilash</Text>
        </Pressable>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1c18ec',
    paddingTop: 60,
  },
  sarlavha: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  tugmalar: {
    paddingHorizontal: 10,
  },
  tugma: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#fff',
    marginHorizontal: 5,
  },
  tugmaFaol: {
    backgroundColor: '#fff',
  },
  tugmaMatn: {
    color: '#fff',
    fontSize: 16,
  },
  tugmaMatnFaol: {
    color: '#1c18ec',
    fontWeight: 'bold',
  },
  karta: {
    margin: 20,
    padding: 25,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
  },
  shahar: {
    color: '#fff',
    fontSize: 34,
    fontWeight: 'bold',
  },
  harorat: {
    color: '#fff',
    fontSize: 70,
    fontWeight: 'bold',
  },
  matn: {
    color: '#fff',
    fontSize: 24,
    marginBottom: 10,
  },
  kichik: {
    color: '#fff',
    fontSize: 18,
    marginTop: 5,
  },
  vaqt: {
    color: '#ddd',
    fontSize: 14,
    marginTop: 20,
  },
  xato: {
    color: '#ffb4b4',
    fontSize: 16,
    marginVertical: 10,
  },
  yangilaTugma: {
    marginTop: 15,
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
  },
  yangilaMatn: {
    color: '#1c18ec',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
