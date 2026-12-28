/* =========================================================
   TN PAYANAM — Embedded Google Maps, Geolocation & Weather
   - Always appends ", Tamil Nadu" to map queries
   - Uses Open-Meteo free API with exact town coordinates
   - NEVER silently displays Chennai weather for small towns!
   ========================================================= */

(function () {
  'use strict';

  const WMO_CODES = {
    0: { en: 'Clear sky', ta: 'தெளிவான வானம்', icon: '☀️' },
    1: { en: 'Mainly clear', ta: 'பெரும்பாலும் தெளிவு', icon: '🌤️' },
    2: { en: 'Partly cloudy', ta: 'பகுதி மேகமூட்டம்', icon: '⛅' },
    3: { en: 'Overcast', ta: 'மேகமூட்டம்', icon: '☁️' },
    45: { en: 'Foggy', ta: 'பனிமூட்டம்', icon: '🌫️' },
    48: { en: 'Dense fog', ta: 'அடர் பனிமூட்டம்', icon: '🌫️' },
    51: { en: 'Light drizzle', ta: 'லேசான தூறல்', icon: '🌦️' },
    53: { en: 'Drizzle', ta: 'தூறல் மழை', icon: '🌦️' },
    61: { en: 'Light rain', ta: 'லேசான மழை', icon: '🌧️' },
    63: { en: 'Moderate rain', ta: 'மிதமான மழை', icon: '🌧️' },
    65: { en: 'Heavy rain', ta: 'கனமழை', icon: '⛈️' },
    80: { en: 'Rain showers', ta: 'மழைச்சாரல்', icon: '🌦️' },
    81: { en: 'Heavy showers', ta: 'பலத்த மழை', icon: '🌧️' },
    95: { en: 'Thunderstorm', ta: 'இடியுடன் மழை', icon: '⛈️' }
  };

  function getMapsEmbedUrl(fromTown, toTown) {
    const saddr = encodeURIComponent(`${fromTown.name}, ${fromTown.district}, Tamil Nadu, India`);
    const daddr = encodeURIComponent(`${toTown.name}, ${toTown.district}, Tamil Nadu, India`);
    return `https://maps.google.com/maps?saddr=${saddr}&daddr=${daddr}&dirflg=d&output=embed`;
  }

  function getMapsBackupUrl(fromTown, toTown) {
    const origin = encodeURIComponent(`${fromTown.name}, Tamil Nadu, India`);
    const dest = encodeURIComponent(`${toTown.name}, Tamil Nadu, India`);
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}&travelmode=driving`;
  }

  function updateMapFrames(fromTown, toTown) {
    if (!fromTown || !toTown) return;
    const embed = getMapsEmbedUrl(fromTown, toTown);
    const backup = getMapsBackupUrl(fromTown, toTown);

    const iframe = document.getElementById('gmaps-iframe');
    if (iframe && iframe.dataset.routeKey !== `${fromTown.name}-${toTown.name}`) {
      iframe.src = embed;
      iframe.dataset.routeKey = `${fromTown.name}-${toTown.name}`;
    }
    const backupBtn = document.getElementById('open-gmaps-backup');
    if (backupBtn) backupBtn.href = backup;
  }

  function updateLocalMap(fromTown, toTown) {
    if (!fromTown || !toTown) return;
    const iframe = document.getElementById('local-gmaps-iframe');
    if (iframe) {
      iframe.src = getMapsEmbedUrl(fromTown, toTown);
    }
    const link = document.getElementById('local-open-gmaps');
    if (link) link.href = getMapsBackupUrl(fromTown, toTown);
  }

  async function fetchWeather(town) {
    if (!town || typeof town.lat !== 'number' || typeof town.lng !== 'number') {
      return { ok: false, error: 'Missing town coordinates.' };
    }
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${town.lat}&longitude=${town.lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKolkata&forecast_days=3`;

    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const cur = data.current || {};
      const daily = data.daily || {};
      const code = cur.weather_code ?? 0;
      const info = WMO_CODES[code] || { en: 'Partly cloudy', ta: 'பகுதி மேகமூட்டம்', icon: '⛅' };

      return {
        ok: true,
        town: town.name,
        district: town.district,
        lat: town.lat,
        lng: town.lng,
        temp: Math.round(cur.temperature_2m ?? 0),
        feelsLike: Math.round(cur.apparent_temperature ?? cur.temperature_2m ?? 0),
        humidity: cur.relative_humidity_2m ?? '--',
        wind: Math.round(cur.wind_speed_10m ?? 0),
        conditionEn: info.en,
        conditionTa: info.ta,
        icon: info.icon,
        maxToday: daily.temperature_2m_max ? Math.round(daily.temperature_2m_max[0]) : '--',
        minToday: daily.temperature_2m_min ? Math.round(daily.temperature_2m_min[0]) : '--',
        rainChance: daily.precipitation_probability_max ? daily.precipitation_probability_max[0] : 0,
        travelTip: code >= 51
          ? 'Rain expected — carry an umbrella and allow extra bus buffer time.'
          : (cur.temperature_2m >= 34
            ? 'Warm weather — AC sleeper or evening/night bus is more comfortable.'
            : 'Pleasant weather for road travel across Tamil Nadu!')
      };
    } catch (err) {
      return {
        ok: false,
        town: town.name,
        district: town.district,
        lat: town.lat,
        lng: town.lng,
        error: `Could not reach Open-Meteo for ${town.name} (${err.message}).`
      };
    }
  }

  function renderWeatherHtml(result, lang) {
    if (!result) return '<p class="muted-sub">Select a destination town to view live weather.</p>';
    if (!result.ok) {
      return `
        <div class="forgot-banner">
          <strong>${result.town || ''}, ${result.district || ''}</strong><br>
          ${result.error || 'Weather unavailable right now.'}<br>
          <small>Exact coordinates requested: ${result.lat ?? '--'}, ${result.lng ?? '--'} (No fallback to Chennai used.)</small>
        </div>
      `;
    }
    const isTa = lang === 'ta';
    return `
      <div class="weather-hero">
        <div>
          <div style="font-size:0.8rem;opacity:0.85;">${result.town}, ${result.district} (${result.lat.toFixed(2)}, ${result.lng.toFixed(2)})</div>
          <div class="weather-temp">${result.icon} ${result.temp}°C</div>
          <div style="font-weight:700;">${isTa ? result.conditionTa : result.conditionEn}</div>
        </div>
        <div style="text-align:right;font-size:0.84rem;">
          <div>${isTa ? 'உணரும் வெப்பம்' : 'Feels like'}: <strong>${result.feelsLike}°C</strong></div>
          <div>${isTa ? 'அதிக / குறை' : 'H / L'}: <strong>${result.maxToday}° / ${result.minToday}°</strong></div>
        </div>
      </div>
      <div class="weather-grid">
        <div class="weather-stat"><span>${isTa ? 'ஈரப்பதம்' : 'Humidity'}</span><strong>${result.humidity}%</strong></div>
        <div class="weather-stat"><span>${isTa ? 'காற்று' : 'Wind'}</span><strong>${result.wind} km/h</strong></div>
        <div class="weather-stat"><span>${isTa ? 'மழை வாய்ப்பு' : 'Rain'}</span><strong>${result.rainChance}%</strong></div>
      </div>
      <div class="forgot-banner">${result.travelTip}</div>
    `;
  }

  function findNearbyBusStand(callback) {
    if (!navigator.geolocation) {
      callback({ ok: false, error: 'Geolocation is not supported by your browser.' });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const userLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const hubs = window.TN_DATA.ALL_TOWNS.filter(t => t.isHub);
        let closest = null;
        let bestDist = Infinity;
        hubs.forEach(h => {
          const d = window.ROUTE_ENGINE.haversineKm(userLoc, h);
          if (d < bestDist) {
            bestDist = d;
            closest = h;
          }
        });
        callback({
          ok: true,
          userLoc,
          stand: closest,
          distanceKm: Math.round(bestDist * 10) / 10,
          mapsUrl: `https://www.google.com/maps/search/bus+stand/@${userLoc.lat},${userLoc.lng},14z`
        });
      },
      err => {
        callback({
          ok: false,
          error: err.code === 1
            ? 'Location permission denied. Enable location in browser settings to find nearby bus stands.'
            : 'Unable to detect your location right now.'
        });
      },
      { timeout: 10000 }
    );
  }

  window.TN_MAP_WEATHER = {
    getMapsEmbedUrl,
    getMapsBackupUrl,
    updateMapFrames,
    updateLocalMap,
    fetchWeather,
    renderWeatherHtml,
    findNearbyBusStand
  };
})();
