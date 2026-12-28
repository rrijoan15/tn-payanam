/* =========================================================
   TN PAYANAM — Payani AI Chatbot
   - Avatar: payani-ai.png (FAB, header, EVERY bot message)
   - Languages: Tamil (தமிழ்), English, Tanglish
   - Context memory: remembers last route, budget & type
   - Auto-fills search form & updates map, buses, weather
   - Web Speech API (ta-IN / en-IN) + SpeechSynthesis TTS
   - Always provides helpful answer + 3 clickable suggestions
   - Wiped completely on logout
   ========================================================= */

(function () {
  'use strict';

  const CHAT_KEY = 'tnpayanam_chat_history';
  let messages = [];
  let ctx = {
    lastFrom: null,
    lastTo: null,
    lastRoute: null,
    lastWeather: null,
    lastBudget: null,
    lastType: null,
    lastTime: null,
    lastLang: 'en'
  };
  let voiceEnabled = true;
  let recognition = null;
  let isListening = false;

  const TANGLISH_WORDS = [
    'evlo', 'evalavu', 'iruka', 'irukka', 'irundhu', 'irunthu', 'la', 'ku', 'kku',
    'bus', 'vara', 'poga', 'eppo', 'enga', 'sollu', 'sollunga', 'venum', 'nalla',
    'kaalai', 'rathiri', 'iravu', 'madhiyam', 'sayangalam', 'vellai', 'thambi',
    'anna', 'vanakkam', 'romba', 'kammi', 'vela', 'vilai', 'kidaikuma', 'pogalam',
    'ennachu', 'epdi', 'eppadi', 'paakanum', 'mela', 'keela'
  ];

  function detectLanguage(text) {
    if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
    const lower = String(text || '').toLowerCase();
    const tokens = lower.split(/\s+/);
    const tanglishHits = tokens.filter(w => TANGLISH_WORDS.includes(w.replace(/[^a-z]/g, ''))).length;
    if (tanglishHits >= 1 && /(evlo|iruka|irukka|irundhu|irunthu|sollu|venum|eppo|enga|vilai|kaalai|rathiri|kidaikuma|pogalam|eppadi|la\b|ku\b)/i.test(lower)) {
      return 'tanglish';
    }
    return window.APP_STATE?.lang === 'ta' ? 'ta' : 'en';
  }

  function parseQuery(rawText) {
    const text = String(rawText || '').trim();
    const lower = text.toLowerCase();
    const townsFound = window.TN_DATA.findTownsInText(text);

    // Handle Tanglish "X la irundhu Y ku" or "X to Y" or "X - Y"
    let fromTown = null;
    let toTown = null;
    if (townsFound.length >= 2) {
      fromTown = townsFound[0];
      toTown = townsFound[1];
      // Reverse ONLY if "irundhu / irunthu / from" clearly comes right after the second town
      // e.g. "Trichy ku Madurai la irundhu bus" -> Madurai is origin, Trichy is destination
      const secondIdx = lower.indexOf(townsFound[1].name.toLowerCase());
      const firstIdx = lower.indexOf(townsFound[0].name.toLowerCase());
      const irundhuAfterSecond = secondIdx >= 0 && /(?:irundhu|irunthu|from)\b/.test(lower.slice(secondIdx + townsFound[1].name.length, secondIdx + townsFound[1].name.length + 18));
      const kuAfterFirst = firstIdx >= 0 && /\b(?:ku|kku|to)\b/.test(lower.slice(firstIdx + townsFound[0].name.length, firstIdx + townsFound[0].name.length + 8));
      if (irundhuAfterSecond && kuAfterFirst) {
        fromTown = townsFound[1];
        toTown = townsFound[0];
      }
    } else if (townsFound.length === 1) {
      // Single town mentioned: use as destination if "to / ku" appears
      if (/\b(weather|mazhai|veyil|climate|வானிலை)\b/i.test(lower)) {
        toTown = townsFound[0];
      } else if (ctx.lastFrom && ctx.lastFrom.name !== townsFound[0].name) {
        fromTown = ctx.lastFrom;
        toTown = townsFound[0];
      } else {
        toTown = townsFound[0];
      }
    }

    // Parse budget (e.g., "under 1000", "below 800", "1000 kulla")
    let budget = null;
    const budgetMatch = lower.match(/(?:under|below|max|less than|within|₹|rs\.?)\s*(\d{2,4})|(\d{2,4})\s*(?:kulla|rs|rupees|ரூபாய்)/i);
    if (budgetMatch) {
      budget = parseInt(budgetMatch[1] || budgetMatch[2], 10);
    }

    // Parse bus type
    let type = null;
    if (/ac sleeper|a\/c sleeper|volvo sleeper|ஏசி ஸ்லீப்பர்/i.test(lower)) type = 'AC Sleeper';
    else if (/non[\s-]?ac sleeper|non[\s-]?a\/c/i.test(lower)) type = 'Non-AC Sleeper';
    else if (/sleeper|ஸ்லீப்பர்/i.test(lower)) type = /ac|ஏசி/i.test(lower) ? 'AC Sleeper' : 'Non-AC Sleeper';
    else if (/semi[\s-]?sleeper|செமி ஸ்லீப்பர்/i.test(lower)) type = 'Semi-Sleeper';
    else if (/seater|sitting|சீட்டர்|ordinary/i.test(lower)) type = 'Seater';
    else if (/\bac\b|ஏசி/i.test(lower)) type = 'AC Sleeper';

    // Parse time preference
    let timePref = null;
    if (/night|rathiri|iravu|overnight|இரவு/i.test(lower)) timePref = 'night';
    else if (/morning|kaalai|early|காலை/i.test(lower)) timePref = 'morning';
    else if (/evening|sayangalam|மாலை/i.test(lower)) timePref = 'evening';
    else if (/afternoon|madhiyam|மதியம்/i.test(lower)) timePref = 'afternoon';

    // Detect specific intent
    const intents = {
      greeting: /^(hi|hello|hey|vanakkam|வணக்கம்|namaste|yo)\b/i.test(lower),
      price: /price|fare|cost|ticket|rate|evlo|evalavu|vilai|vela|விலை|கட்டணம்|எவ்வளவு/i.test(lower),
      toll: /toll|plaza|டோல்|சுங்க/i.test(lower),
      halt: /halt|stop|via|stand|நிறுத்தம்|வழி|ஸ்டாப்/i.test(lower),
      weather: /weather|temp|rain|climate|hot|cold|mazhai|veyil|வானிலை|மழை|வெயில்/i.test(lower),
      distance: /distance|km|how far|thooram|தூரம்|கிலோமீட்டர்/i.test(lower),
      cheapest: /cheap|lowest|budget|kammi|மலிவான|குறைந்த/i.test(lower),
      fastest: /fast|quick|shortest|வேகமான|சீக்கிரம்/i.test(lower),
      best: /best|recommend|top|nalla|சிறந்த|நல்ல/i.test(lower),
      firstLast: /first bus|last bus|முதல்|கடைசி/i.test(lower),
      boarding: /boarding|dropping|pickup|where to catch|ஏறும்|இறங்கும்/i.test(lower),
      freeBus: /free bus|women|ladies|student|concession|vidiyal|இலவச|பெண்கள்|மாணவர்/i.test(lower),
      festival: /pongal|deepavali|diwali|festival|crowd|weekend|திருவிழா|பொங்கல்|தீபாவளி|கூட்டம்/i.test(lower),
      privateVsGov: /private|gov|tnstc|setc|government|தனியார்|அரசு/i.test(lower),
      bestTime: /best time|when to travel|எப்போது/i.test(lower)
    };

    return { fromTown, toTown, budget, type, timePref, intents };
  }

  function defaultSuggestions(lang) {
    if (lang === 'ta') {
      return [
        'உடுமலைப்பேட்டை டூ மதுரை பஸ்',
        'கோவை டூ சென்னை இரவு AC பஸ் ₹1000க்குள்',
        'டோல் கட்டணம் மற்றும் வானிலை எவ்வளவு?'
      ];
    }
    if (lang === 'tanglish') {
      return [
        'Udumalpet to Madurai price evlo?',
        'Madurai la irundhu Trichy ku morning bus',
        'Coimbatore to Chennai night AC under 1000'
      ];
    }
    return [
      'Coimbatore to Chennai night AC under 1000',
      'Udumalpet to Madurai bus timings & fare',
      'Pollachi to Chennai toll & weather'
    ];
  }

  function routeFollowUps(route, lang) {
    if (lang === 'ta') {
      return [
        `${route.fromTown.name} டூ ${route.toTown.name} விலை எவ்வளவு?`,
        'இரவு AC பஸ் இருக்கா?',
        'டோல் & வானிலை தகவல்'
      ];
    }
    if (lang === 'tanglish') {
      return [
        'Price evlo?',
        'Night AC bus iruka?',
        'Toll & halts sollu'
      ];
    }
    return [
      `Cheapest bus ${route.fromTown.name} to ${route.toTown.name}`,
      'Show toll gates & halts',
      `Weather in ${route.toTown.name}`
    ];
  }

  async function buildReply(userText) {
    const lang = detectLanguage(userText);
    ctx.lastLang = lang;
    const p = parseQuery(userText);

    // Update context when new towns or filters are parsed
    let routeChanged = false;
    if (p.fromTown && p.toTown) {
      ctx.lastFrom = p.fromTown;
      ctx.lastTo = p.toTown;
      routeChanged = true;
    } else if (p.toTown && ctx.lastFrom && !p.intents.weather) {
      ctx.lastTo = p.toTown;
      routeChanged = true;
    } else if (p.toTown && p.intents.weather) {
      // Only fetch weather for requested town
      const w = await window.TN_MAP_WEATHER.fetchWeather(p.toTown);
      const reply = w.ok
        ? (lang === 'ta'
          ? `🌤️ <strong>${w.town}</strong> வானிலை: <strong>${w.temp}°C</strong> (${w.conditionTa}), ஈரப்பதம் ${w.humidity}%, மழை வாய்ப்பு ${w.rainChance}%.<br>${w.travelTip}`
          : lang === 'tanglish'
            ? `🌤️ <strong>${w.town}</strong> weather ippo <strong>${w.temp}°C</strong> (${w.conditionEn}), humidity ${w.humidity}%, rain chance ${w.rainChance}%. ${w.travelTip}`
            : `🌤️ Live weather in <strong>${w.town}, ${w.district}</strong>: <strong>${w.temp}°C</strong> (${w.conditionEn}), Humidity ${w.humidity}%, Rain chance ${w.rainChance}%.<br>${w.travelTip}`)
        : `Could not reach Open-Meteo for ${p.toTown.name} right now (${w.error}). No fallback to Chennai was used.`;
      return { text: reply, suggestions: ctx.lastRoute ? routeFollowUps(ctx.lastRoute, lang) : defaultSuggestions(lang) };
    }

    if (p.budget) ctx.lastBudget = p.budget;
    if (p.type) ctx.lastType = p.type;
    if (p.timePref) ctx.lastTime = p.timePref;

    // Greeting
    if (p.intents.greeting && !routeChanged) {
      const text = lang === 'ta'
        ? 'வணக்கம்! நான் <strong>பயணி AI</strong> 🚌. தமிழ்நாட்டின் 38 மாவட்டங்கள் &amp; 400+ ஊர்களின் பஸ் நேரம், கட்டணம் (approx), டோல், நிறுத்தங்கள் மற்றும் வானிலை கேளுங்கள்!'
        : lang === 'tanglish'
          ? 'Vanakkam! Naan <strong>Payani AI</strong> 🚌. Tamil Nadu 38 districts bus timing, price (approx), toll, halts, weather edhuvum kelunga — form &amp; map automatic-aa update aagum!'
          : 'Vanakkam! I am <strong>Payani AI</strong> 🚌. Ask me about any route across all 38 districts of Tamil Nadu — timings, approx fares, tolls, halts, weather, night AC buses, or free bus rules!';
      return { text, suggestions: defaultSuggestions(lang) };
    }

    // Women free bus / student concession
    if (p.intents.freeBus) {
      const text = lang === 'ta'
        ? '👩 <strong>விடியல் பயணம்</strong> திட்டத்தின் கீழ் தமிழ்நாட்டின் அரசு சாதாரண (வெள்ளை/பிங்க்) நகரப் பேருந்துகளில் பெண்கள், திருநங்கைகள் மற்றும் மாற்றுத்திறனாளிகள் <strong>இலவசமாக</strong> பயணிக்கலாம்.<br>🎓 பள்ளி மாணவர்களுக்கு 100% இலவச பஸ் பாஸ், கல்லூரி மாணவர்களுக்கு 50% வரை சலுகை பாஸ் கிடைக்கும்.'
        : lang === 'tanglish'
          ? '👩 <strong>Vidiyal Payanam</strong> moolama TNSTC ordinary town buses-la pengal (women) <strong>FREE-aa</strong> travel pannalam! (Express/AC/SETC ku illa).<br>🎓 School students ku 100% free pass, college students ku subsidized concession pass kidaikum.'
          : '👩 Under <strong>Vidiyal Payanam</strong>, women, transgender persons &amp; persons with disabilities travel <strong>FREE</strong> on TNSTC ordinary town buses (not Express/AC/SETC).<br>🎓 School students get 100% free bus passes; college students get subsidized passes with Bonafide + ID.';
      return { text, suggestions: defaultSuggestions(lang) };
    }

    // Festival / weekend crowd warning
    if (p.intents.festival) {
      const text = lang === 'ta'
        ? '⚠️ <strong>பண்டிகை &amp; வார இறுதி எச்சரிக்கை:</strong> பொங்கல், தீபாவளி, ஆயுத பூஜை மற்றும் வெள்ளிக்கிழமை இரவுகளில் டிக்கெட் விலை 30–80% வரை உயரலாம். குறைந்தது 15–30 நாட்களுக்கு முன் TNSTC/SETC அல்லது redBus/AbhiBus-ல் முன்பதிவு செய்யுங்கள்!'
        : lang === 'tanglish'
          ? '⚠️ <strong>Festival / Weekend Warning:</strong> Pongal, Deepavali, Ayudha Pooja &amp; Friday nights-la romba crowd irukum, private sleeper fare 30–80% extra aagalam. 15–30 days munnadi book pannunga!'
          : '⚠️ <strong>Festival &amp; Weekend Warning:</strong> Heavy crowds and +30–80% private surge fares occur during Pongal, Deepavali, Ayudha Pooja &amp; Friday–Sunday peaks. Book 15–30 days early via SETC/TNSTC, redBus, or AbhiBus!';
      return { text, suggestions: defaultSuggestions(lang) };
    }

    // If a route is provided OR exists in context, compute it
    if (routeChanged && ctx.lastFrom && ctx.lastTo) {
      const route = window.ROUTE_ENGINE.searchRoute(ctx.lastFrom, ctx.lastTo, window.APP_STATE?.date);
      ctx.lastRoute = route;
      // Auto-update the page's form, bus list, map & weather!
      if (window.TN_APP && typeof window.TN_APP.applyRouteFromAI === 'function') {
        window.TN_APP.applyRouteFromAI(route.fromTown, route.toTown, {
          type: p.type || undefined,
          budget: p.budget || undefined
        });
      }
    }

    const route = ctx.lastRoute || (window.APP_STATE?.currentRoute ?? null);
    if (!route) {
      const text = lang === 'ta'
        ? 'நான் உதவ தயார்! எந்த ஊரில் இருந்து எந்த ஊருக்கு செல்ல வேண்டும் என்று கூறுங்கள் (எ.கா: "உடுமலைப்பேட்டை டூ மதுரை").'
        : lang === 'tanglish'
          ? 'Indha kelvi ku naan help panren! First "From" &amp; "To" ooru sollunga — e.g. "Udumalpet to Madurai" — apram timing, price, toll, weather ellam solren.'
          : 'I would love to help! Tell me your <strong>From and To</strong> towns (e.g., "Udumalpet to Madurai") and I will immediately update your bus list, map, tolls, halts, and destination weather.';
      return { text, suggestions: defaultSuggestions(lang) };
    }

    // Filter matching buses for context response
    let matched = [...route.buses];
    if (p.type) matched = matched.filter(b => b.type === p.type);
    if (p.timePref === 'night') matched = matched.filter(b => b.isNight);
    if (p.timePref === 'morning') matched = matched.filter(b => b.depMins >= 270 && b.depMins < 720);
    if (p.timePref === 'evening') matched = matched.filter(b => b.depMins >= 960 && b.depMins < 1200);
    if (p.budget) matched = matched.filter(b => b.fare <= p.budget);
    const sampleList = (matched.length ? matched : route.buses).slice(0, 3);
    const cheapest = [...route.buses].sort((a, b) => a.fare - b.fare)[0];
    const fastest = [...route.buses].sort((a, b) => a.durationMins - b.durationMins)[0];

    // Answer specific follow-up intents
    if (p.intents.price) {
      const minF = Math.min(...route.buses.map(b => b.fare));
      const maxF = Math.max(...route.buses.map(b => b.fare));
      const text = lang === 'ta'
        ? `💰 <strong>${route.fromTown.name} → ${route.toTown.name}</strong> கட்டணம் (approx): ₹${minF} முதல் ₹${maxF} வரை.<br>• TNSTC/SETC: ~₹${route.compare.tnstc}<br>• AbhiBus: ~₹${route.compare.abhibus}<br>• redBus: ~₹${route.compare.redbus}`
        : lang === 'tanglish'
          ? `💰 <strong>${route.fromTown.name} → ${route.toTown.name}</strong> approx price ₹${minF} – ₹${maxF}!<br>• Cheapest TNSTC/SETC: ~₹${route.compare.tnstc}<br>• AbhiBus: ~₹${route.compare.abhibus} | redBus: ~₹${route.compare.redbus}`
          : `💰 Approx fare for <strong>${route.fromTown.name} → ${route.toTown.name}</strong>: <strong>₹${minF} – ₹${maxF}</strong>.<br>• TNSTC/SETC: ~₹${route.compare.tnstc} (cheapest)<br>• AbhiBus: ~₹${route.compare.abhibus} • redBus: ~₹${route.compare.redbus}`;
      return { text, suggestions: routeFollowUps(route, lang) };
    }

    if (p.intents.toll) {
      const tollStr = route.tolls.length
        ? route.tolls.map(t => `${t.name} (~₹${t.fee})`).join(', ')
        : 'No major highway toll plaza on this short route.';
      const text = lang === 'ta'
        ? `🛣️ <strong>${route.highway}</strong> வழியாக ${route.tolls.length} டோல் பிளாசா (மொத்தம் approx <strong>₹${route.totalToll}</strong>): ${tollStr}`
        : `🛣️ Corridor <strong>${route.highway}</strong> has <strong>${route.tolls.length}</strong> approx toll plaza(s), total <strong>~₹${route.totalToll}</strong>: ${tollStr}`;
      return { text, suggestions: routeFollowUps(route, lang) };
    }

    if (p.intents.halt) {
      const haltsStr = route.halts.map(h => `${h.town.replace(' Bus Stand', '')} (${h.time})`).join(' → ');
      return {
        text: `🚏 <strong>${route.fromTown.name} → ${route.toTown.name}</strong> stops (approx):<br>${haltsStr}`,
        suggestions: routeFollowUps(route, lang)
      };
    }

    if (p.intents.distance || p.intents.fastest) {
      return {
        text: `📏 Distance: <strong>${route.distanceKm} km</strong> via <strong>${route.highway}</strong> (~${route.durationText}).<br>⚡ Fastest option: <strong>${fastest.operator}</strong> (${fastest.type}) — ${fastest.durationText}, approx ₹${fastest.fare}.`,
        suggestions: routeFollowUps(route, lang)
      };
    }

    if (p.intents.cheapest) {
      return {
        text: `🏷️ Cheapest bus on <strong>${route.fromTown.name} → ${route.toTown.name}</strong>: <strong>${cheapest.operator}</strong> (${cheapest.type}) at <strong>${cheapest.depTime}</strong> — approx <strong>₹${cheapest.fare}</strong>.`,
        suggestions: routeFollowUps(route, lang)
      };
    }

    if (p.intents.boarding) {
      return {
        text: `📍 <strong>Boarding (${route.fromTown.name}):</strong> ${route.boarding.slice(0, 3).join(', ')}.<br>📍 <strong>Dropping (${route.toTown.name}):</strong> ${route.dropping.slice(0, 3).join(', ')}.`,
        suggestions: routeFollowUps(route, lang)
      };
    }

    if (p.intents.firstLast) {
      const sorted = [...route.buses].sort((a, b) => a.depMins - b.depMins);
      return {
        text: `⏰ <strong>First Bus:</strong> ${sorted[0].operator} at ${sorted[0].depTime} (~₹${sorted[0].fare})<br>🌙 <strong>Last Bus:</strong> ${sorted[sorted.length - 1].operator} at ${sorted[sorted.length - 1].depTime} (~₹${sorted[sorted.length - 1].fare})`,
        suggestions: routeFollowUps(route, lang)
      };
    }

    if (p.intents.weather) {
      const w = await window.TN_MAP_WEATHER.fetchWeather(route.toTown);
      const wTxt = w.ok
        ? `🌤️ <strong>${w.town}</strong> weather: <strong>${w.temp}°C</strong> (${lang === 'ta' ? w.conditionTa : w.conditionEn}), Humidity ${w.humidity}%, Rain ${w.rainChance}%. ${w.travelTip}`
        : `Weather fetch for ${route.toTown.name} failed (${w.error}).`;
      return { text: wTxt, suggestions: routeFollowUps(route, lang) };
    }

    if (p.intents.privateVsGov) {
      const gov = route.buses.find(b => b.category === 'gov');
      const priv = route.buses.find(b => b.category === 'private');
      return {
        text: `🏛️ <strong>TNSTC / SETC:</strong> Budget friendly (~₹${gov ? gov.fare : route.compare.tnstc}), reliable government stands.<br>🚌 <strong>Private (KPN, Parveen, SRS, YBM, SRM):</strong> More AC Sleeper comfort, charging &amp; blankets (~₹${priv ? priv.fare : route.compare.redbus}).`,
        suggestions: routeFollowUps(route, lang)
      };
    }

    if (p.intents.bestTime) {
      return {
        text: `🕒 ${route.bestTimeNote}`,
        suggestions: routeFollowUps(route, lang)
      };
    }

    // Default rich route summary (also covers "night AC bus under 1000" & new route searches!)
    const noteBudget = (p.budget && matched.length === 0)
      ? `<br><em>Note: No exact bus under ₹${p.budget}; showing closest options.</em>`
      : '';
    const listHtml = sampleList.map(b =>
      `• <strong>${b.operator}</strong> (${b.type}) — ${b.depTime} → ${b.arrTime} — <strong>~₹${b.fare}</strong>`
    ).join('<br>');

    const header = lang === 'ta'
      ? `✅ <strong>${route.fromTown.name} → ${route.toTown.name}</strong> (${route.distanceKm} km, ${route.highway}, ~${route.durationText}):<br>பஸ் பட்டியல், வரைபடம் &amp; வானிலை அப்டேட் செய்யப்பட்டது!`
      : lang === 'tanglish'
        ? `✅ <strong>${route.fromTown.name} → ${route.toTown.name}</strong> (${route.distanceKm} km, ${route.highway}, ~${route.durationText}):<br>Form, bus list, map &amp; weather update pannitten!`
        : `✅ <strong>${route.fromTown.name} → ${route.toTown.name}</strong> (${route.distanceKm} km, ${route.highway}, ~${route.durationText}):<br>Updated bus list, map, tolls &amp; destination weather on the page!`;

    const connectLine = route.connectingInfo
      ? `<br>🔄 ${route.connectingInfo.message}`
      : '';

    return {
      text: `${header}${connectLine}<br><br>${listHtml}${noteBudget}<br><br>🛣️ Toll: ~₹${route.totalToll} • ${route.bestTimeNote}`,
      suggestions: routeFollowUps(route, lang)
    };
  }

  function saveHistory() {
    try {
      localStorage.setItem(CHAT_KEY, JSON.stringify(messages.slice(-50)));
    } catch {
      // Ignore quota errors
    }
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(CHAT_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      messages = Array.isArray(parsed) ? parsed : [];
    } catch {
      messages = [];
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function speak(text, lang) {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const plain = String(text).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const utter = new SpeechSynthesisUtterance(plain);
      utter.lang = lang === 'ta' ? 'ta-IN' : 'en-IN';
      const voices = window.speechSynthesis.getVoices();
      const matchedVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(lang === 'ta' ? 'ta' : 'en-in'))
        || voices.find(v => v.lang && v.lang.toLowerCase().startsWith(lang === 'ta' ? 'ta' : 'en'));
      if (matchedVoice) utter.voice = matchedVoice;
      window.speechSynthesis.speak(utter);
    } catch {
      // Speech fallback silent
    }
  }

  function renderSuggestions(chips) {
    const bar = document.getElementById('chat-suggestions');
    if (!bar) return;
    const list = (chips && chips.length) ? chips.slice(0, 3) : defaultSuggestions(ctx.lastLang);
    bar.innerHTML = '';
    list.forEach(txt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-chip';
      btn.textContent = txt;
      btn.addEventListener('click', () => handleSend(txt));
      bar.appendChild(btn);
    });
  }

  function renderMessages() {
    const box = document.getElementById('chat-messages');
    if (!box) return;
    box.innerHTML = '';
    messages.forEach(m => {
      const row = document.createElement('div');
      row.className = `chat-msg ${m.role}`;
      if (m.role === 'bot') {
        row.innerHTML = `
          <img src="payani-ai.png" alt="Payani AI" class="chat-bot-pic">
          <div class="chat-bubble">${m.html}</div>
        `;
      } else {
        row.innerHTML = `<div class="chat-bubble">${escapeHtml(m.text)}</div>`;
      }
      box.appendChild(row);
    });
    box.scrollTop = box.scrollHeight;
  }

  function addWelcomeIfEmpty() {
    if (messages.length > 0) return;
    const isTa = window.APP_STATE?.lang === 'ta';
    const html = isTa
      ? 'வணக்கம்! நான் <strong>பயணி AI</strong> 🚌. தமிழ், English அல்லது Tanglish-ல் கேளுங்கள் — எ.கா: "உடுமலைப்பேட்டை டூ மதுரை" அல்லது "Coimbatore to Chennai night AC under 1000".'
      : 'Vanakkam! I am <strong>Payani AI</strong> 🚌. Ask me in <strong>English, Tamil (தமிழ்), or Tanglish</strong>! Try: <em>"Coimbatore to Chennai night AC under 1000"</em> or <em>"Madurai la irundhu Trichy ku morning bus"</em>.';
    messages.push({ role: 'bot', html });
    renderMessages();
    renderSuggestions(defaultSuggestions(isTa ? 'ta' : 'en'));
  }

  async function handleSend(textOverride) {
    const input = document.getElementById('chat-input');
    const raw = (textOverride !== undefined ? textOverride : (input ? input.value : '')).trim();
    if (!raw) return;
    if (input) input.value = '';

    messages.push({ role: 'user', text: raw });
    renderMessages();
    saveHistory();

    const reply = await buildReply(raw);
    messages.push({ role: 'bot', html: reply.text });
    renderMessages();
    renderSuggestions(reply.suggestions);
    saveHistory();
    speak(reply.text, ctx.lastLang);
  }

  function clearHistory(silent) {
    messages = [];
    ctx = {
      lastFrom: null,
      lastTo: null,
      lastRoute: null,
      lastWeather: null,
      lastBudget: null,
      lastType: null,
      lastTime: null,
      lastLang: window.APP_STATE?.lang || 'en'
    };
    localStorage.removeItem(CHAT_KEY);
    sessionStorage.removeItem(CHAT_KEY);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    renderMessages();
    if (!silent) {
      addWelcomeIfEmpty();
      if (window.TN_APP?.toast) window.TN_APP.toast('Payani AI chat cleared.');
    }
  }

  function toggleVoiceInput() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const status = document.getElementById('voice-status');
    const micBtn = document.getElementById('chat-mic-btn');
    if (!SpeechRec) {
      if (status) {
        status.textContent = 'Voice input is not supported in this browser. Please type your question.';
        status.classList.remove('hidden');
        setTimeout(() => status.classList.add('hidden'), 4500);
      }
      return;
    }

    if (isListening && recognition) {
      recognition.stop();
      return;
    }

    recognition = new SpeechRec();
    recognition.lang = window.APP_STATE?.lang === 'ta' ? 'ta-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isListening = true;
      if (micBtn) micBtn.classList.add('listening');
      if (status) {
        status.textContent = recognition.lang === 'ta-IN' ? '🎙️ கேட்கிறது (தமிழ்)... பேசுங்கள்' : '🎙️ Listening (en-IN)... Speak now';
        status.classList.remove('hidden');
      }
    };
    recognition.onresult = event => {
      const transcript = event.results[0][0].transcript;
      const input = document.getElementById('chat-input');
      if (input) input.value = transcript;
      handleSend(transcript);
    };
    recognition.onerror = () => {
      if (status) {
        status.textContent = 'Could not hear clearly. Please try again or type.';
        status.classList.remove('hidden');
        setTimeout(() => status.classList.add('hidden'), 3000);
      }
    };
    recognition.onend = () => {
      isListening = false;
      if (micBtn) micBtn.classList.remove('listening');
      if (status) status.classList.add('hidden');
    };
    recognition.start();
  }

  function init() {
    loadHistory();
    const fab = document.getElementById('payani-fab');
    const drawer = document.getElementById('payani-drawer');
    const closeBtn = document.getElementById('chat-close-btn');
    const form = document.getElementById('chat-form');
    const clearBtn = document.getElementById('chat-clear-btn');
    const micBtn = document.getElementById('chat-mic-btn');
    const voiceBtn = document.getElementById('chat-voice-toggle');

    if (fab && drawer) {
      fab.addEventListener('click', () => {
        drawer.classList.toggle('hidden');
        if (!drawer.classList.contains('hidden')) {
          addWelcomeIfEmpty();
          renderMessages();
        }
      });
    }
    if (closeBtn && drawer) {
      closeBtn.addEventListener('click', () => drawer.classList.add('hidden'));
    }
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        handleSend();
      });
    }
    if (clearBtn) clearBtn.addEventListener('click', () => clearHistory(false));
    if (micBtn) micBtn.addEventListener('click', toggleVoiceInput);
    if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        voiceEnabled = !voiceEnabled;
        voiceBtn.textContent = voiceEnabled ? '🔊' : '🔇';
        const toggle = document.getElementById('settings-voice-toggle');
        if (toggle) toggle.checked = voiceEnabled;
      });
    }

    const settingsToggle = document.getElementById('settings-voice-toggle');
    if (settingsToggle) {
      settingsToggle.addEventListener('change', () => {
        voiceEnabled = settingsToggle.checked;
        if (voiceBtn) voiceBtn.textContent = voiceEnabled ? '🔊' : '🔇';
      });
    }

    renderMessages();
    renderSuggestions(defaultSuggestions(window.APP_STATE?.lang || 'en'));
  }

  window.PayaniAI = {
    init,
    clearHistory,
    sendMessage: handleSend,
    testAsk: buildReply,
    onLoginFreshStart: () => {
      loadHistory();
      renderMessages();
      addWelcomeIfEmpty();
    },
    onLanguageChange: (lang) => {
      ctx.lastLang = lang;
      renderSuggestions(ctx.lastRoute ? routeFollowUps(ctx.lastRoute, lang) : defaultSuggestions(lang));
    }
  };
})();
