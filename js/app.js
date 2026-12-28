/* =========================================================
   TN PAYANAM — Main Application Controller
   - Full Tamil / English i18n across entire site & chatbot
   - Dark / Light theme persistence
   - Reusable DistrictCombo: Dual-mode (Type 2+ letters OR
     Click & Scroll) grouped ALL 38 districts dropdown on
     EVERY From/To input (Dashboard, Main, Local, Return)
   - Synchronizes Bus Results, Preview Photo, Map, Tolls,
     Halts, Weather, Price Compare, Wallet & LocalStorage
   ========================================================= */

(function () {
  'use strict';

  const STORAGE = {
    theme: 'tnpayanam_theme',
    lang: 'tnpayanam_lang',
    recent: 'tnpayanam_recent_searches',
    favs: 'tnpayanam_favourite_routes',
    wallet: 'tnpayanam_ticket_wallet',
    trips: 'tnpayanam_my_trips',
    notifs: 'tnpayanam_notifications',
    feedback: 'tnpayanam_feedback'
  };

  const I18N = {
    en: {
      auth_tagline: "Tamil Nadu's Smart Bus Finder across all 38 Districts",
      login: 'Login',
      signup: 'Sign Up',
      email_label: 'Email Address',
      password_label: 'Password',
      remember_me: 'Remember me',
      forgot_password: 'Forgot Password?',
      login_btn: 'Sign In to TN PAYANAM',
      full_name: 'Full Name',
      phone_label: 'Mobile Number (Optional)',
      confirm_password: 'Confirm Password',
      create_account: 'Create Account',
      forgot_desc: 'Enter your registered email to reset your password locally on this device.',
      new_password: 'New Password',
      reset_pw_btn: 'Reset Password',
      back_to_login: 'Back to Login',
      auth_local_note: "Demo portfolio app — accounts are stored in your browser's localStorage. No server required.",
      nav_dashboard: 'Dashboard',
      nav_search: 'Search Buses',
      nav_map: 'Map & Weather',
      nav_local: 'Local Bus',
      nav_wallet: 'Wallet & Trips',
      nav_more: 'More',
      logout: 'Logout',
      hero_badge: '38 Districts • 400+ Towns • Approx Live Guide',
      welcome_prefix: 'Vanakkam,',
      hero_sub: 'Search TNSTC, SETC & top private buses, compare fares, view highway tolls, halts, real maps & destination weather.',
      stat_districts: 'Districts',
      stat_towns: 'Towns',
      stat_operators: 'Operators',
      quick_search_title: 'Quick Bus Search',
      approx_notice: 'Sample timings & fares marked as approx',
      travel_date: 'Travel Date',
      find_buses: 'Find Buses',
      popular_towns: 'Popular:',
      explore_features: 'Explore All Features',
      tap_card_hint: 'Tap any card to open',
      popular_routes_title: 'Popular Tamil Nadu Routes',
      click_autofill_hint: 'Click any card to auto-fill & search',
      recent_searches: 'Recent Searches',
      favourite_routes: 'Favourite Routes',
      clear: 'Clear',
      add_new: 'Search',
      search_buses_title: 'Search Tamil Nadu Buses',
      save_fav: 'Save Route',
      share_wa: 'WhatsApp Share',
      districts_filter: 'Districts:',
      bus_type: 'Bus Type',
      all_types: 'All Types',
      operator: 'Operator',
      all_operators: 'All Operators',
      sort_by: 'Sort By',
      sort_dep: 'Earliest Departure',
      sort_cheap: 'Lowest Fare (approx)',
      sort_fast: 'Fastest Journey',
      sort_rating: 'Highest Rated',
      max_budget: 'Max Fare (₹)',
      amenities: 'Amenities:',
      am_charging: 'Charging Point',
      am_blanket: 'Blanket',
      am_water: 'Water Bottle',
      am_wifi: 'WiFi',
      buses_found: 'Buses Found',
      approx_fares_timings: '(timings & fares are approx)',
      view_map_tolls: 'Map, Tolls & Weather',
      card_compare: 'Price Compare',
      card_return: 'Return Planner',
      card_festivals: 'Festivals',
      card_free_bus: 'Free Bus & Concessions',
      card_help: 'Help & FAQ',
      map_title: 'Route Map, Highways, Tolls & Weather',
      nearby_stand: 'Nearby Bus Stand',
      open_gmaps: 'Open in Google Maps',
      map_footnote: 'Always appends ", Tamil Nadu" to avoid wrong locations. If the embedded map is blocked by your browser, use the "Open in Google Maps" button above.',
      dest_weather: 'Destination Weather',
      refresh: 'Refresh',
      boarding_dropping: 'Boarding & Dropping Points',
      halt_stands: 'Route Halt Stands (approx timings)',
      toll_gates: 'Toll Plazas & Charges (approx)',
      local_bus_title: 'Local Town Bus Search',
      local_bus_sub: 'Short-distance TNSTC town & mofussil buses with map, stops, approx fare, and Women Free Bus eligibility.',
      women_free_tag: '👩 Free for Women (Ordinary Town Buses)',
      find_local: 'Find Local Buses',
      local_bus_results: 'Local Bus Services',
      local_route_map: 'Local Route Map',
      compare_title: 'Fare Comparison: redBus vs AbhiBus vs TNSTC',
      compare_note: 'Note: All prices shown are approximate estimates based on route distance and bus category. Final live seat fares appear on the official booking site when you click Book Now.',
      return_title: 'Return Trip Planner',
      return_sub: 'Plan your onward and return journey together and see combined approx fares.',
      onward_date: 'Onward Date',
      return_date: 'Return Date',
      plan_trip: 'Plan Return Trip',
      ticket_wallet: 'Ticket Wallet',
      save_current_trip: 'Save Sample Ticket',
      my_trips: 'My Trips History',
      pnr_title: 'PNR Status & Official Tracking',
      pnr_sub: 'Check your official booking status and live GPS bus location directly on partner portals.',
      cancel_refund_title: 'Cancellation & Refund Rules (TNSTC approx guide)',
      festivals_title: 'Tamil Nadu Festival Travel Calendar',
      festivals_sub: 'Plan ahead for Pongal, Deepavali, Ayudha Pooja & summer rushes with crowd warnings and booking reminders.',
      women_free_title: 'Vidiyal Payanam — Free Bus Travel for Women',
      student_title: 'Student Free Bus Pass & Concessions',
      helpline_title: 'TNSTC & SETC 24×7 Helplines',
      faq_title: 'Help & Frequently Asked Questions',
      feedback_title: 'Send Feedback',
      fb_category: 'Category',
      fb_message: 'Your Message',
      submit_feedback: 'Submit Feedback',
      more_tools: 'More Tools & Travel Info',
      profile_title: 'My Profile',
      home_town: 'Home Town',
      save_profile: 'Save Profile',
      settings_title: 'App Settings',
      setting_theme: 'Dark / Light Theme',
      setting_theme_desc: 'Switch visual appearance',
      setting_lang: 'Language (English / தமிழ்)',
      setting_lang_desc: 'Changes entire app & Payani AI language',
      setting_voice: 'Payani AI Voice Output',
      setting_voice_desc: 'Read replies aloud using SpeechSynthesis',
      setting_clear_chat: 'Clear Payani AI History',
      setting_clear_chat_desc: 'Chat is also auto-deleted on logout',
      logout_full: 'Logout & Clear Chat History',
      profile: 'Profile',
      settings: 'Settings',
      quick_links: 'Quick Links',
      official_portals: 'Official Portals',
      footer_desc: '1st Year Portfolio Project • Connecting all 38 districts & 400+ towns of Tamil Nadu with routes, maps, weather & Payani AI.',
      footer_disclaimer: 'Sample timings, tolls & fares are marked as approx. Final seat booking happens on official sites.',
      chat_subtitle: 'Tamil • English • Tanglish Bus Guide',
      notifications: 'Notifications',
      mark_all_read: 'Mark all as read',
      from_label: 'From Town',
      to_label: 'To Town'
    },
    ta: {
      auth_tagline: 'தமிழ்நாட்டின் 38 மாவட்டங்களுக்கான ஸ்மார்ட் பேருந்து தேடல்',
      login: 'உள்நுழைவு',
      signup: 'பதிவு செய்க',
      email_label: 'மின்னஞ்சல் முகவரி',
      password_label: 'கடவுச்சொல்',
      remember_me: 'என்னை நினைவில் கொள்',
      forgot_password: 'கடவுச்சொல் மறந்ததா?',
      login_btn: 'TN PAYANAM-ல் உள்நுழைக',
      full_name: 'முழுப் பெயர்',
      phone_label: 'கைபேசி எண் (விருப்பமானது)',
      confirm_password: 'கடவுச்சொல் உறுதிப்படுத்தவும்',
      create_account: 'கணக்கு உருவாக்கவும்',
      forgot_desc: 'உங்கள் பதிவு செய்யப்பட்ட மின்னஞ்சலை உள்ளிட்டு கடவுச்சொல்லை மாற்றவும்.',
      new_password: 'புதிய கடவுச்சொல்',
      reset_pw_btn: 'கடவுச்சொல் மாற்றுக',
      back_to_login: 'உள்நுழைவுக்குத் திரும்புக',
      auth_local_note: 'டெமோ போர்ட்ஃபோலியோ செயலி — கணக்குகள் உங்கள் உலாவி localStorage-ல் சேமிக்கப்படும்.',
      nav_dashboard: 'முகப்பு',
      nav_search: 'பேருந்து தேடல்',
      nav_map: 'வரைபடம் & வானிலை',
      nav_local: 'நகரப் பேருந்து',
      nav_wallet: 'வாலட் & பயணங்கள்',
      nav_more: 'மேலும்',
      logout: 'வெளியேறு',
      hero_badge: '38 மாவட்டங்கள் • 400+ ஊர்கள் • தோராய நேரடி வழிகாட்டி',
      welcome_prefix: 'வணக்கம்,',
      hero_sub: 'TNSTC, SETC மற்றும் தனியார் பேருந்துகள், கட்டண ஒப்பீடு, சுங்கச்சாவடி, நிறுத்தங்கள், வரைபடம் & வானிலை காண்க.',
      stat_districts: 'மாவட்டங்கள்',
      stat_towns: 'ஊர்கள்',
      stat_operators: 'நிறுவனங்கள்',
      quick_search_title: 'விரைவு பேருந்து தேடல்',
      approx_notice: 'நேரம் மற்றும் கட்டணம் தோராயமானவை (approx)',
      travel_date: 'பயணத் தேதி',
      find_buses: 'பேருந்துகளைத் தேடு',
      popular_towns: 'பிரபல ஊர்கள்:',
      explore_features: 'அனைத்து வசதிகள்',
      tap_card_hint: 'திறக்க அட்டையைத் தட்டவும்',
      popular_routes_title: 'பிரபல தமிழ்நாடு வழித்தடங்கள்',
      click_autofill_hint: 'தானாகத் தேட அட்டையைக் கிளிக் செய்க',
      recent_searches: 'சமீபத்திய தேடல்கள்',
      favourite_routes: 'விருப்பமான வழித்தடங்கள்',
      clear: 'அழி',
      add_new: 'தேடுக',
      search_buses_title: 'தமிழ்நாடு பேருந்துகளைத் தேடுங்கள்',
      save_fav: 'விருப்பத்தில் சேர்',
      share_wa: 'WhatsApp பகிர்வு',
      districts_filter: 'மாவட்டங்கள்:',
      bus_type: 'பேருந்து வகை',
      all_types: 'அனைத்து வகைகள்',
      operator: 'நிறுவனம்',
      all_operators: 'அனைத்து நிறுவனங்கள்',
      sort_by: 'வரிசைப்படுத்தல்',
      sort_dep: 'முதலில் புறப்படும்',
      sort_cheap: 'குறைந்த கட்டணம் (approx)',
      sort_fast: 'வேகமான பயணம்',
      sort_rating: 'அதிக மதிப்பீடு',
      max_budget: 'அதிகபட்ச கட்டணம் (₹)',
      amenities: 'வசதிகள்:',
      am_charging: 'சார்ஜிங் பாயிண்ட்',
      am_blanket: 'போர்வை',
      am_water: 'குடிநீர் பாட்டில்',
      am_wifi: 'வைஃபை',
      buses_found: 'பேருந்துகள் கிடைத்தன',
      approx_fares_timings: '(நேரம் & கட்டணம் தோராயம்)',
      view_map_tolls: 'வரைபடம், டோல் & வானிலை',
      card_compare: 'கட்டண ஒப்பீடு',
      card_return: 'திரும்பு பயணம்',
      card_festivals: 'திருவிழாக்கள்',
      card_free_bus: 'இலவச பஸ் & சலுகைகள்',
      card_help: 'உதவி & FAQ',
      map_title: 'வழித்தட வரைபடம், நெடுஞ்சாலை, டோல் & வானிலை',
      nearby_stand: 'அருகிலுள்ள பஸ் நிலையம்',
      open_gmaps: 'Google Maps-ல் திறக்க',
      map_footnote: 'தவறான இடத்தைத் தவிர்க்க ", Tamil Nadu" எப்போதும் சேர்க்கப்படும்.',
      dest_weather: 'சேருமிட வானிலை',
      refresh: 'புதுப்பி',
      boarding_dropping: 'ஏறும் & இறங்கும் இடங்கள்',
      halt_stands: 'இடைநிறுத்தங்கள் (approx நேரம்)',
      toll_gates: 'சுங்கச்சாவடிகள் & கட்டணம் (approx)',
      local_bus_title: 'உள்ளூர் நகரப் பேருந்து தேடல்',
      local_bus_sub: 'வரைபடம், நிறுத்தங்கள், கட்டணம் மற்றும் பெண்கள் இலவச பேருந்து விவரம்.',
      women_free_tag: '👩 பெண்களுக்கு இலவசம் (சாதாரண நகரப் பேருந்துகள்)',
      find_local: 'உள்ளூர் பேருந்து தேடு',
      local_bus_results: 'உள்ளூர் பேருந்து சேவைகள்',
      local_route_map: 'உள்ளூர் வழித்தட வரைபடம்',
      compare_title: 'கட்டண ஒப்பீடு: redBus vs AbhiBus vs TNSTC',
      compare_note: 'குறிப்பு: அனைத்து விலைகளும் தோராயமானவை. இறுதி விலை அதிகாரப்பூர்வ தளத்தில் தோன்றும்.',
      return_title: 'திரும்பு பயணத் திட்டம்',
      return_sub: 'செல்லும் மற்றும் திரும்பும் பயணத்தை ஒன்றாகத் திட்டமிடுங்கள்.',
      onward_date: 'செல்லும் தேதி',
      return_date: 'திரும்பும் தேதி',
      plan_trip: 'பயணம் திட்டமிடு',
      ticket_wallet: 'டிக்கெட் வாலட்',
      save_current_trip: 'மாதிரி டிக்கெட் சேர்',
      my_trips: 'என் பயண வரலாறு',
      pnr_title: 'PNR நிலை & நேரடி கண்காணிப்பு',
      pnr_sub: 'அதிகாரப்பூர்வ தளங்களில் டிக்கெட் நிலை மற்றும் நேரடி பஸ் இருப்பிடத்தைக் காண்க.',
      cancel_refund_title: 'ரத்து & பணம் திரும்பப் பெறும் விதிகள் (approx)',
      festivals_title: 'தமிழ்நாடு திருவிழா பயண நாட்காட்டி',
      festivals_sub: 'பொங்கல், தீபாவளி, ஆயுத பூஜை கூட்ட எச்சரிக்கைகள்.',
      women_free_title: 'விடியல் பயணம் — பெண்களுக்கான இலவசப் பேருந்து',
      student_title: 'மாணவர் இலவச பஸ் பாஸ் & சலுகைகள்',
      helpline_title: 'TNSTC & SETC 24×7 உதவி எண்கள்',
      faq_title: 'உதவி & அடிக்கடி கேட்கப்படும் கேள்விகள்',
      feedback_title: 'கருத்து அனுப்புக',
      fb_category: 'பிரிவு',
      fb_message: 'உங்கள் செய்தி',
      submit_feedback: 'கருத்து சமர்ப்பி',
      more_tools: 'மேலும் கருவிகள் & தகவல்கள்',
      profile_title: 'என் சுயவிவரம்',
      home_town: 'சொந்த ஊர்',
      save_profile: 'சுயவிவரம் சேமி',
      settings_title: 'செயலி அமைப்புகள்',
      setting_theme: 'கருப்பு / வெளிர் தீம்',
      setting_theme_desc: 'தோற்றத்தை மாற்றவும்',
      setting_lang: 'மொழி (English / தமிழ்)',
      setting_lang_desc: 'முழு செயலியும் பயணி AI மொழியும் மாறும்',
      setting_voice: 'பயணி AI குரல் வெளியீடு',
      setting_voice_desc: 'பதில்களைக் குரலில் கேட்கவும்',
      setting_clear_chat: 'பயணி AI அரட்டையை அழி',
      setting_clear_chat_desc: 'வெளியேறும்போது அரட்டை தானாக அழிக்கப்படும்',
      logout_full: 'வெளியேறு & அரட்டை வரலாற்றை அழி',
      profile: 'சுயவிவரம்',
      settings: 'அமைப்புகள்',
      quick_links: 'விரைவு இணைப்புகள்',
      official_portals: 'அதிகாரப்பூர்வ தளங்கள்',
      footer_desc: 'முதலாம் ஆண்டு போர்ட்ஃபோலியோ திட்டம் • 38 மாவட்டங்கள் & 400+ ஊர்களை இணைக்கும் பேருந்து வழிகாட்டி.',
      footer_disclaimer: 'நேரம், டோல் மற்றும் கட்டணம் தோராயமானவை (approx).',
      chat_subtitle: 'தமிழ் • English • Tanglish வழிகாட்டி',
      notifications: 'அறிவிப்புகள்',
      mark_all_read: 'அனைத்தையும் படித்ததாகக் குறி',
      from_label: 'புறப்படும் ஊர்',
      to_label: 'சேருமிட ஊர்'
    }
  };

  function tomorrowIso(daysOffset = 0) {
    const d = new Date();
    d.setDate(d.getDate() + daysOffset);
    return d.toISOString().split('T')[0];
  }

  const STATE = {
    lang: localStorage.getItem(STORAGE.lang) || 'en',
    theme: localStorage.getItem(STORAGE.theme) || 'light',
    fromTown: window.TN_DATA.resolveTown('Udumalpet'),
    toTown: window.TN_DATA.resolveTown('Madurai'),
    date: tomorrowIso(1),
    currentRoute: null,
    selectedBusId: null,
    selectedDistrict: null,
    combos: {}
  };
  window.APP_STATE = STATE;

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore quota errors
    }
  }

  function toast(msg, kind = 'info') {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const el = document.createElement('div');
    el.className = `toast ${kind}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }

  // ---------- Dual-Mode Grouped 38-District Combobox ----------
  function createDistrictCombo(containerId, labelKey, initialTown, onSelect) {
    const slot = document.getElementById(containerId);
    if (!slot) return null;

    let selectedTown = initialTown || null;
    let isOpen = false;

    const wrap = document.createElement('div');
    wrap.className = 'district-combo';
    wrap.innerHTML = `
      <label class="combo-label" data-i18n="${labelKey}">${I18N[STATE.lang][labelKey]}</label>
      <div class="combo-input-wrap">
        <input type="text" class="combo-input" autocomplete="off" spellcheck="false"
               placeholder="Type 2 letters or click to scroll all 38 districts..."
               aria-autocomplete="list" aria-expanded="false">
        <button type="button" class="combo-arrow" tabindex="-1" aria-label="Open town list">▾</button>
      </div>
      <div class="combo-dropdown hidden" role="listbox"></div>
    `;
    slot.innerHTML = '';
    slot.appendChild(wrap);

    const input = wrap.querySelector('.combo-input');
    const arrow = wrap.querySelector('.combo-arrow');
    const dropdown = wrap.querySelector('.combo-dropdown');

    function setTownValue(town, trigger) {
      selectedTown = town;
      input.value = town ? `${town.name}, ${town.district}` : '';
      if (trigger && typeof onSelect === 'function' && town) onSelect(town);
    }

    function renderDropdown(filterText) {
      const q = String(filterText || '').trim().toLowerCase();
      // If query looks like exact selected label "Town, District", show full 38-district list!
      const showAll = q.length < 2 || (selectedTown && q === `${selectedTown.name}, ${selectedTown.district}`.toLowerCase());
      let html = '';
      let matchCount = 0;

      window.TN_DATA.DISTRICTS.forEach(d => {
        const dLower = d.name.toLowerCase();
        const filtered = showAll
          ? d.towns
          : d.towns.filter(t => {
              const name = t[0].toLowerCase();
              const ta = t[1].toLowerCase();
              return name.includes(q) || ta.includes(q) || dLower.includes(q);
            });
        if (!filtered.length) return;

        html += `<div class="combo-district-header">${d.name.toUpperCase()} DISTRICT (${d.ta})</div>`;
        filtered.forEach(t => {
          matchCount++;
          const townName = t[0];
          const isSelected = selectedTown && selectedTown.name === townName;
          const hubBadge = t[4] ? `<span class="combo-opt-hub">Hub</span>` : '';
          const displayLabel = STATE.lang === 'ta' ? `${t[1]} (${townName})` : townName;
          html += `
            <button type="button" class="combo-option ${isSelected ? 'selected' : ''}" role="option" data-town="${townName}">
              <span class="combo-opt-name">${displayLabel}</span>
              ${hubBadge}
            </button>
          `;
        });
      });

      const meta = `<div class="combo-dropdown-meta">${showAll ? `All 38 Districts • ${matchCount} Towns` : `${matchCount} matching town(s) across Tamil Nadu`}</div>`;
      dropdown.innerHTML = matchCount ? (meta + html) : `<div class="combo-empty">No matching town found for "${filterText}". Try Udumalpet, Pollachi, Madurai or Coimbatore.</div>`;

      dropdown.querySelectorAll('.combo-option').forEach(btn => {
        btn.addEventListener('mousedown', e => {
          e.preventDefault();
          const tObj = window.TN_DATA.resolveTown(btn.dataset.town);
          setTownValue(tObj, true);
          close();
        });
      });
    }

    function open(useFilter) {
      // Close all other dropdowns first
      document.querySelectorAll('.combo-dropdown').forEach(d => {
        if (d !== dropdown) d.classList.add('hidden');
      });
      isOpen = true;
      dropdown.classList.remove('hidden');
      input.setAttribute('aria-expanded', 'true');
      renderDropdown(useFilter ? input.value : '');
    }

    function close() {
      isOpen = false;
      dropdown.classList.add('hidden');
      input.setAttribute('aria-expanded', 'false');
      if (selectedTown && input.value.trim() !== `${selectedTown.name}, ${selectedTown.district}`) {
        const resolved = window.TN_DATA.resolveTown(input.value);
        if (resolved) setTownValue(resolved, false);
        else setTownValue(selectedTown, false);
      }
    }

    input.addEventListener('focus', () => {
      open(false);
    });
    input.addEventListener('click', () => {
      if (!isOpen) open(false);
    });
    input.addEventListener('input', () => {
      open(true);
    });
    input.addEventListener('blur', () => {
      setTimeout(close, 140);
    });
    arrow.addEventListener('mousedown', e => {
      e.preventDefault();
      if (isOpen) close();
      else {
        input.focus();
        open(false);
      }
    });

    setTownValue(selectedTown, false);

    return {
      getTown: () => selectedTown,
      setTown: (t) => setTownValue(t, false),
      refreshLabels: () => {
        const lbl = wrap.querySelector('.combo-label');
        if (lbl) lbl.textContent = I18N[STATE.lang][labelKey];
      }
    };
  }

  // ---------- Theme & Language ----------
  function applyTheme(theme) {
    STATE.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE.theme, theme);
    const icon = theme === 'dark' ? '☀️' : '🌙';
    const el1 = document.getElementById('theme-icon');
    const el2 = document.getElementById('auth-theme-icon');
    if (el1) el1.textContent = icon;
    if (el2) el2.textContent = icon;
  }

  function applyLanguage(lang) {
    STATE.lang = lang;
    localStorage.setItem(STORAGE.lang, lang);
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
    const dict = I18N[lang] || I18N.en;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });

    const t1 = document.getElementById('lang-toggle');
    if (t1) t1.textContent = lang === 'ta' ? 'EN' : 'தமிழ்';
    const t2 = document.getElementById('auth-lang-toggle');
    if (t2) t2.textContent = lang === 'ta' ? 'EN / தமிழ்' : 'தமிழ் / EN';

    Object.values(STATE.combos).forEach(c => c && c.refreshLabels && c.refreshLabels());
    renderDashboardCards();
    renderPopularRoutes();
    if (STATE.currentRoute) renderAllRoutePanels(STATE.currentRoute, false);
    if (window.PayaniAI) window.PayaniAI.onLanguageChange(lang);
  }

  // ---------- View Navigation ----------
  function switchView(viewName) {
    const targetName = viewName === 'settings' ? 'profile' : viewName;
    document.querySelectorAll('.app-view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById(`view-${targetName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-link').forEach(b => {
      b.classList.toggle('active', b.dataset.view === targetName);
    });
    const drawer = document.getElementById('mobile-nav-drawer');
    if (drawer) drawer.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (targetName === 'map' && STATE.currentRoute) {
      window.TN_MAP_WEATHER.updateMapFrames(STATE.currentRoute.fromTown, STATE.currentRoute.toTown);
      refreshWeather(STATE.currentRoute.toTown);
    }
    if (targetName === 'local') {
      runLocalSearch(STATE.fromTown, STATE.toTown);
    }
  }

  // ---------- Dashboard Option Cards ----------
  const FEATURE_CARDS = [
    { view: 'search', icon: '🚌', titleEn: 'Search Buses', titleTa: 'பேருந்து தேடல்', subEn: 'All 38 districts & 16 operators', subTa: '38 மாவட்டங்கள் & 16 நிறுவனங்கள்', tone: 'maroon' },
    { view: 'local', icon: '🏘️', titleEn: 'Local Town Bus', titleTa: 'நகரப் பேருந்து', subEn: 'Town routes, map & women free info', subTa: 'உள்ளூர் வழிகள் & இலவச தகவல்', tone: 'green' },
    { view: 'map', icon: '🗺️', titleEn: 'Route Map & Tolls', titleTa: 'வரைபடம் & டோல்', subEn: 'Highways, halts & toll plaza fees', subTa: 'நெடுஞ்சாலை, நிறுத்தம் & டோல்', tone: 'gold' },
    { view: 'map', icon: '🌤️', titleEn: 'Destination Weather', titleTa: 'சேருமிட வானிலை', subEn: 'Live Open-Meteo for exact town', subTa: 'துல்லிய ஊர் நேரடி வானிலை', tone: 'green' },
    { view: 'compare', icon: '⚖️', titleEn: 'Price Compare', titleTa: 'கட்டண ஒப்பீடு', subEn: 'redBus vs AbhiBus vs TNSTC', subTa: 'குறைந்த கட்டணத்தை அறிக', tone: 'gold' },
    { view: 'return', icon: '🔁', titleEn: 'Return Planner', titleTa: 'திரும்பு பயணம்', subEn: 'Onward + return combo approx fare', subTa: 'இருவழி பயணத் திட்டம்', tone: 'maroon' },
    { view: 'wallet', icon: '🎫', titleEn: 'Ticket Wallet', titleTa: 'டிக்கெட் வாலட்', subEn: 'Saved tickets, PNR & live tracking', subTa: 'சேமித்த டிக்கெட்கள் & PNR', tone: 'gold' },
    { view: 'festivals', icon: '🎉', titleEn: 'Festival Calendar', titleTa: 'திருவிழா நாட்காட்டி', subEn: 'Pongal, Deepavali crowd alerts', subTa: 'பண்டிகை முன்பதிவு எச்சரிக்கை', tone: 'maroon' },
    { view: 'concessions', icon: '👩', titleEn: 'Free Bus & Students', titleTa: 'இலவச பஸ் & மாணவர்', subEn: 'Vidiyal Payanam & pass rules', subTa: 'விடியல் பயணம் & சலுகைகள்', tone: 'green' },
    { view: 'help', icon: '❓', titleEn: 'Help, FAQ & Feedback', titleTa: 'உதவி & கருத்து', subEn: 'Guides, helpline & feedback form', subTa: 'உதவி எண் & கேள்விகள்', tone: 'maroon' },
    { view: 'profile', icon: '👤', titleEn: 'Profile & Settings', titleTa: 'சுயவிவரம் & அமைப்பு', subEn: 'Theme, language & voice controls', subTa: 'தீம், மொழி & குரல் அமைப்பு', tone: 'gold' },
    { action: 'chat', icon: '🤖', titleEn: 'Ask Payani AI', titleTa: 'பயணி AI உதவியாளர்', subEn: 'Tamil, English, Tanglish & voice', subTa: 'தமிழ், English & குரல் தேடல்', tone: 'green' }
  ];

  function renderDashboardCards() {
    const isTa = STATE.lang === 'ta';
    const build = (list) => list.map(c => `
      <button type="button" class="feature-card tone-${c.tone}" ${c.view ? `data-view-jump="${c.view}"` : 'data-open-chat="1"'}>
        <div class="feature-icon">${c.icon}</div>
        <strong>${isTa ? c.titleTa : c.titleEn}</strong>
        <span>${isTa ? c.subTa : c.subEn}</span>
      </button>
    `).join('');

    const dashGrid = document.getElementById('dashboard-feature-grid');
    if (dashGrid) dashGrid.innerHTML = build(FEATURE_CARDS);
    const moreGrid = document.getElementById('more-feature-grid');
    if (moreGrid) moreGrid.innerHTML = build(FEATURE_CARDS.slice(4));
  }

  // ---------- Popular Chips, District Chips & Route Photo Cards ----------
  function renderPopularChips() {
    const el = document.getElementById('dash-popular-chips');
    if (!el) return;
    el.innerHTML = window.TN_DATA.POPULAR_CHIPS.map(name => `
      <button type="button" class="chip" data-quick-town="${name}">${name}</button>
    `).join('');

    el.querySelectorAll('[data-quick-town]').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = window.TN_DATA.resolveTown(btn.dataset.quickTown);
        if (!chosen) return;
        const from = STATE.combos.dashFrom.getTown() || STATE.fromTown;
        if (from && from.name !== chosen.name) {
          STATE.combos.dashTo.setTown(chosen);
          runSearch(from, chosen, document.getElementById('dash-date').value, true);
        } else {
          STATE.combos.dashFrom.setTown(chosen);
          toast(`Selected ${chosen.label} as From town.`);
        }
      });
    });
  }

  function renderDistrictChips() {
    const el = document.getElementById('district-chips');
    if (!el) return;
    el.innerHTML = window.TN_DATA.DISTRICTS.map(d => `
      <button type="button" class="chip ${STATE.selectedDistrict === d.name ? 'active' : ''}" data-district="${d.name}">
        ${STATE.lang === 'ta' ? d.ta : d.name}
      </button>
    `).join('');

    el.querySelectorAll('[data-district]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dName = btn.dataset.district;
        const d = window.TN_DATA.DISTRICT_MAP[dName];
        if (!d) return;
        const hubTown = window.TN_DATA.resolveTown(d.hub);
        STATE.selectedDistrict = dName;
        if (hubTown && hubTown.name !== STATE.fromTown.name) {
          runSearch(STATE.fromTown, hubTown, STATE.date, false);
        }
        el.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === btn));
      });
    });
  }

  function renderPopularRoutes() {
    const grid = document.getElementById('popular-routes-grid');
    if (!grid) return;
    const isTa = STATE.lang === 'ta';
    grid.innerHTML = window.TN_DATA.POPULAR_ROUTES.map(r => {
      const f = window.TN_DATA.resolveTown(r.from);
      const t = window.TN_DATA.resolveTown(r.to);
      const km = window.ROUTE_ENGINE.haversineKm(f, t) * 1.26;
      const approxFare = Math.max(25, Math.round((km * 1.15) / 5) * 5);
      return `
        <button type="button" class="route-photo-card" data-from="${r.from}" data-to="${r.to}">
          <div class="route-photo-img-wrap">
            <img src="${r.image}" alt="${r.alt}" loading="lazy" onerror="this.style.opacity='0'">
            <span class="route-photo-badge">${isTa ? r.taTag : r.tag}</span>
          </div>
          <div class="route-photo-body">
            <h3>${r.from} → ${r.to}</h3>
            <p>${r.caption}</p>
            <div class="route-photo-meta">
              <span>~${Math.round(km)} km</span>
              <span>approx ₹${approxFare}+</span>
            </div>
          </div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.route-photo-card').forEach(card => {
      card.addEventListener('click', () => {
        const f = window.TN_DATA.resolveTown(card.dataset.from);
        const t = window.TN_DATA.resolveTown(card.dataset.to);
        if (f && t) runSearch(f, t, STATE.date, true);
      });
    });
  }

  function populateOperatorFilter() {
    const sel = document.getElementById('filter-operator');
    if (!sel) return;
    sel.innerHTML = `<option value="all">All Operators (16)</option>` +
      window.ROUTE_ENGINE.OPERATORS.map(op => `<option value="${op.name}">${op.name}</option>`).join('');
  }

  // ---------- Search Execution & Rendering ----------
  function syncAllCombos(fromTown, toTown, dateVal) {
    STATE.fromTown = fromTown;
    STATE.toTown = toTown;
    if (dateVal) STATE.date = dateVal;

    if (STATE.combos.dashFrom) STATE.combos.dashFrom.setTown(fromTown);
    if (STATE.combos.dashTo) STATE.combos.dashTo.setTown(toTown);
    if (STATE.combos.mainFrom) STATE.combos.mainFrom.setTown(fromTown);
    if (STATE.combos.mainTo) STATE.combos.mainTo.setTown(toTown);
    if (STATE.combos.localFrom) STATE.combos.localFrom.setTown(fromTown);
    if (STATE.combos.localTo) STATE.combos.localTo.setTown(toTown);
    if (STATE.combos.retFrom) STATE.combos.retFrom.setTown(fromTown);
    if (STATE.combos.retTo) STATE.combos.retTo.setTown(toTown);

    ['dash-date', 'main-date'].forEach(id => {
      const el = document.getElementById(id);
      if (el && dateVal) el.value = dateVal;
    });
  }

  function runSearch(fromTown, toTown, dateStr, navigateToSearch) {
    if (!fromTown || !toTown) {
      toast('Please select both From and To towns.');
      return;
    }
    const route = window.ROUTE_ENGINE.searchRoute(fromTown, toTown, dateStr || STATE.date);
    if (!route) return;

    STATE.currentRoute = route;
    STATE.selectedBusId = route.buses[0]?.id || null;
    syncAllCombos(route.fromTown, route.toTown, route.date);
    recordRecentSearch(route);
    renderAllRoutePanels(route, true);
    if (navigateToSearch) switchView('search');
  }

  function getFilteredBuses(route) {
    const typeVal = document.getElementById('filter-type')?.value || 'all';
    const opVal = document.getElementById('filter-operator')?.value || 'all';
    const sortVal = document.getElementById('filter-sort')?.value || 'departure';
    const budgetVal = parseInt(document.getElementById('filter-budget')?.value || '', 10);
    const reqAmenities = Array.from(document.querySelectorAll('.amenity-chk:checked')).map(c => c.value);

    let list = route.buses.filter(b => {
      if (typeVal !== 'all' && b.type !== typeVal) return false;
      if (opVal !== 'all' && b.operator !== opVal) return false;
      if (!isNaN(budgetVal) && budgetVal > 0 && b.fare > budgetVal) return false;
      if (reqAmenities.length && !reqAmenities.every(a => b.amenities.includes(a))) return false;
      return true;
    });

    if (sortVal === 'fare_low') list.sort((a, b) => a.fare - b.fare);
    else if (sortVal === 'duration') list.sort((a, b) => a.durationMins - b.durationMins);
    else if (sortVal === 'rating') list.sort((a, b) => b.rating - a.rating);
    else list.sort((a, b) => a.depMins - b.depMins);

    return list;
  }

  function renderBusPreview(bus, route) {
    const box = document.getElementById('bus-preview-card');
    if (!box) return;
    if (!bus) {
      box.innerHTML = '';
      return;
    }
    const typeFilter = document.getElementById('filter-type')?.value;
    const previewPhoto = (typeFilter && typeFilter !== 'all' && bus.type !== typeFilter)
      ? (window.ROUTE_ENGINE.TYPE_PHOTOS[typeFilter] || bus.photo)
      : bus.photo;

    box.innerHTML = `
      <div class="bus-preview-img">
        <img src="${previewPhoto}" alt="${bus.operator} ${bus.type}" id="preview-bus-photo" onerror="this.src='logo.png'">
        <span class="preview-badge">${bus.category === 'gov' ? 'GOVT SERVICE' : bus.category === 'local' ? 'LOCAL TOWN' : 'PRIVATE LUXURY'}</span>
      </div>
      <div class="bus-preview-info">
        <div>
          <h3>${bus.operator} — ${bus.type}</h3>
          <p class="muted-sub">${bus.operatorFull} • Bus No: <strong>${bus.busNumber}</strong> • ★ ${bus.rating}</p>
          <p style="margin:8px 0 0;font-size:0.9rem;">
            <strong>${route.fromTown.name}</strong> (${bus.depTime}) → <strong>${route.toTown.name}</strong> (${bus.arrTime}) • ${bus.durationText} via <strong>${route.highway}</strong>
          </p>
        </div>
        <div class="inline-actions" style="justify-content:space-between;width:100%;">
          <div>
            <span class="fare-amount">~₹${bus.fare}</span>
            <span class="fare-approx">approx / seat • ${bus.seatsLeft} seats left</span>
          </div>
          <div class="inline-actions">
            <a href="${route.bookingLinks.redbus}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">redBus ↗</a>
            <a href="${route.bookingLinks.abhibus}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">AbhiBus ↗</a>
            <a href="${route.bookingLinks.tnstc}" target="_blank" rel="noopener noreferrer" class="btn btn-green btn-sm">TNSTC ↗</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderSeatFinder(route) {
    const row = document.getElementById('seat-finder-row');
    if (!row) return;
    const types = ['AC Sleeper', 'Non-AC Sleeper', 'Semi-Sleeper', 'Seater'];
    const activeType = document.getElementById('filter-type')?.value || 'all';
    row.innerHTML = types.map(t => {
      const matching = route.buses.filter(b => b.type === t);
      const minFare = matching.length ? Math.min(...matching.map(b => b.fare)) : '—';
      return `
        <button type="button" class="seat-card ${activeType === t ? 'active' : ''}" data-pick-type="${t}">
          <strong>${t}</strong>
          <span>${matching.length} buses • ${minFare === '—' ? 'View all' : `from ~₹${minFare}`}</span>
        </button>
      `;
    }).join('');

    row.querySelectorAll('[data-pick-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sel = document.getElementById('filter-type');
        const next = sel.value === btn.dataset.pickType ? 'all' : btn.dataset.pickType;
        sel.value = next;
        renderFilteredResults(route);
      });
    });
  }

  function renderFilteredResults(route) {
    const listEl = document.getElementById('bus-results-list');
    const countEl = document.getElementById('results-count');
    if (!listEl) return;

    const filtered = getFilteredBuses(route);
    if (countEl) countEl.textContent = filtered.length;

    const opVal = document.getElementById('filter-operator')?.value || 'all';
    const selectedBus = filtered.find(b => b.id === STATE.selectedBusId)
      || filtered[0]
      || (opVal !== 'all' ? route.buses.find(b => b.operator === opVal) : route.buses[0]);

    renderBusPreview(selectedBus, route);
    renderSeatFinder(route);

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="card" style="text-align:center;">
          <h3>No exact match for these filters</h3>
          <p class="muted-sub">Try clearing the budget/amenities filter or switching operator to "All Operators".</p>
          <button type="button" class="btn btn-gold btn-sm mt-sm" id="reset-filters-btn">Reset All Filters</button>
        </div>
      `;
      document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
        document.getElementById('filter-type').value = 'all';
        document.getElementById('filter-operator').value = 'all';
        document.getElementById('filter-budget').value = '';
        document.querySelectorAll('.amenity-chk').forEach(c => { c.checked = false; });
        renderFilteredResults(route);
      });
      return;
    }

    listEl.innerHTML = filtered.map(b => `
      <article class="bus-card ${selectedBus && b.id === selectedBus.id ? 'selected-bus' : ''}" data-bus-id="${b.id}">
        <div class="bus-card-thumb">
          <img src="${b.photo}" alt="${b.operator} bus" loading="lazy" onerror="this.src='logo.png'">
          <span class="bus-rating">★ ${b.rating}</span>
        </div>
        <div class="bus-card-main">
          <h3>${b.operator} <small style="font-weight:600;color:var(--text-muted);">(${b.busNumber})</small></h3>
          <div class="bus-sub-line">${b.type} • Via ${b.via} • ${b.highway}</div>
          <div class="bus-time-row">
            <span class="time-strong">${b.depTime}</span>
            <span>→</span>
            <span class="time-strong">${b.arrTime}</span>
            <span class="duration-pill">${b.durationText}</span>
          </div>
          <div class="amenity-tags">
            ${b.amenities.map(a => `<span class="tag">${a.toUpperCase()}</span>`).join('')}
            ${b.womenFree ? '<span class="tag gold">FREE FOR WOMEN</span>' : ''}
            <span class="tag gold">${b.seatsLeft} seats left</span>
          </div>
        </div>
        <div class="bus-card-price">
          <div>
            <div class="fare-amount">~₹${b.fare}</div>
            <div class="fare-approx">approx fare</div>
          </div>
          <div class="book-links-row">
            <a href="${route.bookingLinks.redbus}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" onclick="event.stopPropagation()">redBus</a>
            <a href="${route.bookingLinks.abhibus}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm" onclick="event.stopPropagation()">AbhiBus</a>
            <a href="${route.bookingLinks.tnstc}" target="_blank" rel="noopener noreferrer" class="btn btn-green btn-sm" onclick="event.stopPropagation()">TNSTC</a>
          </div>
          <button type="button" class="link-btn" data-save-ticket="${b.id}" onclick="event.stopPropagation()">+ Save to Wallet</button>
        </div>
      </article>
    `).join('');

    listEl.querySelectorAll('.bus-card').forEach(card => {
      card.addEventListener('click', () => {
        STATE.selectedBusId = card.dataset.busId;
        const chosen = filtered.find(x => x.id === STATE.selectedBusId);
        renderBusPreview(chosen, route);
        listEl.querySelectorAll('.bus-card').forEach(c => c.classList.toggle('selected-bus', c === card));
      });
    });

    listEl.querySelectorAll('[data-save-ticket]').forEach(btn => {
      btn.addEventListener('click', () => {
        const bus = route.buses.find(x => x.id === btn.dataset.saveTicket);
        if (bus) addTicketToWallet(route, bus);
      });
    });
  }

  function renderAllRoutePanels(route, shouldFetchWeather) {
    // Route Summary Strip
    const strip = document.getElementById('route-summary-strip');
    if (strip) {
      strip.innerHTML = `
        <div class="summary-tile"><span>Route</span><strong>${route.fromTown.name} → ${route.toTown.name}</strong></div>
        <div class="summary-tile green"><span>Highway &amp; Distance</span><strong>${route.highway} • ~${route.distanceKm} km</strong></div>
        <div class="summary-tile gold"><span>Travel Time (approx)</span><strong>${route.durationText}</strong></div>
        <div class="summary-tile"><span>Total Tolls (approx)</span><strong>${route.tolls.length} plazas • ₹${route.totalToll}</strong></div>
      `;
    }

    // Connecting bus fallback banner
    const conn = document.getElementById('connecting-notice');
    if (conn) {
      if (route.connectingInfo) {
        conn.innerHTML = `🔄 <strong>Connecting Route Suggestion:</strong> ${route.connectingInfo.message}`;
        conn.classList.remove('hidden');
      } else {
        conn.classList.add('hidden');
      }
    }

    renderFilteredResults(route);

    // Update Map Heading & Metrics
    const mapHeading = document.getElementById('map-route-heading');
    if (mapHeading) mapHeading.textContent = `${route.fromTown.label} → ${route.toTown.label} (${route.highwayLabel})`;
    const mapMetrics = document.getElementById('map-metrics-strip');
    if (mapMetrics) {
      mapMetrics.innerHTML = `
        <div class="summary-tile"><span>Distance</span><strong>~${route.distanceKm} km</strong></div>
        <div class="summary-tile green"><span>Est. Time</span><strong>${route.durationText}</strong></div>
        <div class="summary-tile gold"><span>Highway</span><strong>${route.highway}</strong></div>
        <div class="summary-tile"><span>Toll Total</span><strong>~₹${route.totalToll}</strong></div>
      `;
    }

    window.TN_MAP_WEATHER.updateMapFrames(route.fromTown, route.toTown);

    // Boarding & Dropping
    const bd = document.getElementById('boarding-dropping-panel');
    if (bd) {
      bd.innerHTML = `
        <div class="bd-box"><h4>Boarding (${route.fromTown.name})</h4><ul>${route.boarding.map(p => `<li>${p}</li>`).join('')}</ul></div>
        <div class="bd-box"><h4>Dropping (${route.toTown.name})</h4><ul>${route.dropping.map(p => `<li>${p}</li>`).join('')}</ul></div>
      `;
    }

    // Halts
    const haltsEl = document.getElementById('halts-list');
    if (haltsEl) {
      haltsEl.innerHTML = route.halts.map(h => `
        <div class="timeline-item">
          <div><strong>${h.town}</strong><br><small class="muted-sub">${h.district} • ${h.note}</small></div>
          <strong style="color:var(--maroon);white-space:nowrap;">${h.time}</strong>
        </div>
      `).join('');
    }

    // Tolls
    const tollsEl = document.getElementById('tolls-list');
    const tollBadge = document.getElementById('total-toll-badge');
    if (tollBadge) tollBadge.textContent = `Total ~₹${route.totalToll}`;
    if (tollsEl) {
      tollsEl.innerHTML = route.tolls.length
        ? route.tolls.map(t => `
            <div class="toll-row">
              <div><strong>${t.name}</strong><br><small class="muted-sub">${t.highway} • ${t.note}</small></div>
              <strong>~₹${t.fee}</strong>
            </div>
          `).join('')
        : '<p class="muted-sub">No major national highway toll plazas on this short-distance route.</p>';
    }

    // Price Compare
    renderPriceCompare(route);

    // Fav button label
    updateFavButtonState();

    // Destination Weather (always exact town lat/lng!)
    if (shouldFetchWeather) refreshWeather(route.toTown);
  }

  async function refreshWeather(town) {
    const panel = document.getElementById('weather-panel');
    if (!panel || !town) return;
    panel.innerHTML = `<p class="muted-sub">Fetching live weather for <strong>${town.name}, ${town.district}</strong> (${town.lat.toFixed(2)}, ${town.lng.toFixed(2)})...</p>`;
    const res = await window.TN_MAP_WEATHER.fetchWeather(town);
    panel.innerHTML = window.TN_MAP_WEATHER.renderWeatherHtml(res, STATE.lang);
  }

  function renderPriceCompare(route) {
    const label = document.getElementById('compare-route-label');
    if (label) label.textContent = `${route.fromTown.name} → ${route.toTown.name} • ${route.date} • Approx side-by-side fares`;
    const grid = document.getElementById('price-compare-grid');
    if (!grid) return;

    const min = Math.min(route.compare.tnstc, route.compare.abhibus, route.compare.redbus);
    const items = [
      { key: 'tnstc', title: 'TNSTC / SETC', sub: 'Government Official', price: route.compare.tnstc, url: route.bookingLinks.tnstc, cls: 'btn-green' },
      { key: 'abhibus', title: 'AbhiBus', sub: 'Private + Coupons', price: route.compare.abhibus, url: route.bookingLinks.abhibus, cls: 'btn-gold' },
      { key: 'redbus', title: 'redBus', sub: 'Largest Operator Choice', price: route.compare.redbus, url: route.bookingLinks.redbus, cls: 'btn-primary' }
    ];

    grid.innerHTML = items.map(it => `
      <div class="compare-card ${it.price === min ? 'cheapest' : ''}">
        ${it.price === min ? '<span class="cheapest-ribbon">CHEAPEST ESTIMATE</span>' : ''}
        <h3>${it.title}</h3>
        <span class="muted-sub">${it.sub}</span>
        <div class="compare-price">~₹${it.price}</div>
        <a href="${it.url}" target="_blank" rel="noopener noreferrer" class="btn ${it.cls} btn-block">Book on ${it.title} ↗</a>
      </div>
    `).join('');
  }

  // ---------- Local Bus Search ----------
  function runLocalSearch(fromTown, toTown) {
    if (!fromTown || !toTown) return;
    const res = window.ROUTE_ENGINE.searchLocal(fromTown, toTown);
    if (!res) return;
    window.TN_MAP_WEATHER.updateLocalMap(res.fromTown, res.toTown);
    const box = document.getElementById('local-results-list');
    if (!box) return;
    box.innerHTML = res.localBuses.map(b => `
      <div class="bus-card">
        <div class="bus-card-thumb"><img src="${b.photo}" alt="Local TNSTC town bus" onerror="this.src='logo.png'"></div>
        <div class="bus-card-main">
          <h3>Route ${b.busNumber} — ${b.type}</h3>
          <div class="bus-sub-line">${res.fromTown.name} → ${res.toTown.name} • ${b.frequency}</div>
          <div class="bus-time-row"><span class="time-strong">${b.depTime}</span><span>→</span><span class="time-strong">${b.arrTime}</span><span class="duration-pill">${b.durationText}</span></div>
          <div class="amenity-tags">
            ${b.womenFree ? '<span class="tag">FREE FOR WOMEN</span>' : ''}
            <span class="tag gold">Stops: ${b.stops.slice(0, 4).join(', ')}</span>
          </div>
        </div>
        <div class="bus-card-price">
          <div class="fare-amount">~₹${b.fare}</div>
          <div class="fare-approx">${b.womenFree ? '₹0 for women' : 'approx ticket'}</div>
        </div>
      </div>
    `).join('');
  }

  // ---------- Return Trip Planner ----------
  function renderReturnPlan(fromTown, toTown, outDate, inDate) {
    const out = window.ROUTE_ENGINE.searchRoute(fromTown, toTown, outDate);
    const ret = window.ROUTE_ENGINE.searchRoute(toTown, fromTown, inDate);
    const area = document.getElementById('return-results-area');
    if (!area || !out || !ret) return;

    const totalCombo = out.compare.tnstc + ret.compare.tnstc;
    area.innerHTML = `
      <div class="card">
        <h3>Onward: ${out.fromTown.name} → ${out.toTown.name}</h3>
        <p class="muted-sub">${outDate} • ~${out.distanceKm} km • ${out.durationText}</p>
        <div class="mini-list mt-sm">
          ${out.buses.slice(0, 4).map(b => `<div class="mini-item"><div><strong>${b.operator}</strong> (${b.type})<br><small>${b.depTime} → ${b.arrTime}</small></div><strong>~₹${b.fare}</strong></div>`).join('')}
        </div>
        <a href="${out.bookingLinks.redbus}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm btn-block mt-sm">Book Onward on redBus ↗</a>
      </div>
      <div class="card">
        <h3>Return: ${ret.fromTown.name} → ${ret.toTown.name}</h3>
        <p class="muted-sub">${inDate} • ~${ret.distanceKm} km • ${ret.durationText} • Combined TNSTC ~₹${totalCombo}</p>
        <div class="mini-list mt-sm">
          ${ret.buses.slice(0, 4).map(b => `<div class="mini-item"><div><strong>${b.operator}</strong> (${b.type})<br><small>${b.depTime} → ${b.arrTime}</small></div><strong>~₹${b.fare}</strong></div>`).join('')}
        </div>
        <a href="${ret.bookingLinks.redbus}" target="_blank" rel="noopener noreferrer" class="btn btn-green btn-sm btn-block mt-sm">Book Return on redBus ↗</a>
      </div>
    `;
  }

  // ---------- Recent, Favourites, Wallet, Trips, Notifs ----------
  function recordRecentSearch(route) {
    let list = readJson(STORAGE.recent, []);
    const key = `${route.fromTown.name}->${route.toTown.name}`;
    list = list.filter(x => x.key !== key);
    list.unshift({ key, from: route.fromTown.name, to: route.toTown.name, date: route.date, fare: route.compare.tnstc });
    writeJson(STORAGE.recent, list.slice(0, 8));
    renderRecentAndFavs();
  }

  function updateFavButtonState() {
    const btn = document.getElementById('fav-current-route-btn');
    if (!btn || !STATE.currentRoute) return;
    const favs = readJson(STORAGE.favs, []);
    const key = `${STATE.currentRoute.fromTown.name}->${STATE.currentRoute.toTown.name}`;
    const saved = favs.some(f => f.key === key);
    btn.innerHTML = saved ? '★ <span>Saved</span>' : `☆ <span data-i18n="save_fav">${I18N[STATE.lang].save_fav}</span>`;
  }

  function renderRecentAndFavs() {
    const recEl = document.getElementById('recent-searches-list');
    const favEl = document.getElementById('fav-routes-list');
    const rec = readJson(STORAGE.recent, []);
    const favs = readJson(STORAGE.favs, []);

    if (recEl) {
      recEl.innerHTML = rec.length
        ? rec.map(r => `<div class="mini-item"><button type="button" class="mini-item-btn" data-jump-route="${r.from}|${r.to}"><strong>${r.from} → ${r.to}</strong><br><small class="muted-sub">${r.date} • from ~₹${r.fare}</small></button><span>→</span></div>`).join('')
        : '<p class="muted-sub">Your recent searches will appear here.</p>';
    }
    if (favEl) {
      favEl.innerHTML = favs.length
        ? favs.map(r => `<div class="mini-item"><button type="button" class="mini-item-btn" data-jump-route="${r.from}|${r.to}"><strong>★ ${r.from} → ${r.to}</strong><br><small class="muted-sub">Saved route</small></button><button type="button" class="link-btn" data-del-fav="${r.key}">✕</button></div>`).join('')
        : '<p class="muted-sub">Save your favourite routes from Search results.</p>';
    }

    document.querySelectorAll('[data-jump-route]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [f, t] = btn.dataset.jumpRoute.split('|');
        runSearch(window.TN_DATA.resolveTown(f), window.TN_DATA.resolveTown(t), STATE.date, true);
      });
    });
    document.querySelectorAll('[data-del-fav]').forEach(btn => {
      btn.addEventListener('click', () => {
        const updated = readJson(STORAGE.favs, []).filter(x => x.key !== btn.dataset.delFav);
        writeJson(STORAGE.favs, updated);
        renderRecentAndFavs();
        updateFavButtonState();
      });
    });
  }

  function addTicketToWallet(route, bus) {
    const wallet = readJson(STORAGE.wallet, []);
    const pnr = 'TNP' + Math.floor(100000 + Math.random() * 900000);
    wallet.unshift({
      pnr,
      from: route.fromTown.name,
      to: route.toTown.name,
      date: route.date,
      operator: bus.operator,
      busNumber: bus.busNumber,
      depTime: bus.depTime,
      fare: bus.fare,
      type: bus.type
    });
    writeJson(STORAGE.wallet, wallet.slice(0, 15));

    const trips = readJson(STORAGE.trips, []);
    trips.unshift({ from: route.fromTown.name, to: route.toTown.name, date: route.date, operator: bus.operator, fare: bus.fare });
    writeJson(STORAGE.trips, trips.slice(0, 20));

    addNotification(`Ticket saved to Wallet: ${route.fromTown.name} → ${route.toTown.name} (${pnr})`);
    renderWalletAndTrips();
    toast(`Saved sample ticket (${pnr}) to Ticket Wallet!`, 'success');
  }

  function renderWalletAndTrips() {
    const wEl = document.getElementById('ticket-wallet-list');
    const tEl = document.getElementById('my-trips-list');
    const wallet = readJson(STORAGE.wallet, []);
    const trips = readJson(STORAGE.trips, []);

    if (wEl) {
      wEl.innerHTML = wallet.length
        ? wallet.map((t, idx) => `
            <div class="ticket-card">
              <div class="ticket-head"><span>${t.from} → ${t.to}</span><span>PNR: ${t.pnr}</span></div>
              <div style="font-size:0.86rem;"><strong>${t.operator}</strong> • ${t.type} (${t.busNumber})<br>${t.date} at ${t.depTime} • Approx ₹${t.fare}</div>
              <div class="inline-actions mt-sm">
                <button type="button" class="link-btn" data-del-ticket="${idx}">Remove</button>
              </div>
            </div>
          `).join('')
        : '<p class="muted-sub">No saved tickets yet. Click "+ Save to Wallet" on any bus card.</p>';
      wEl.querySelectorAll('[data-del-ticket]').forEach(btn => {
        btn.addEventListener('click', () => {
          const updated = readJson(STORAGE.wallet, []);
          updated.splice(Number(btn.dataset.delTicket), 1);
          writeJson(STORAGE.wallet, updated);
          renderWalletAndTrips();
        });
      });
    }

    if (tEl) {
      tEl.innerHTML = trips.length
        ? trips.map(tr => `<div class="mini-item"><div><strong>${tr.from} → ${tr.to}</strong><br><small class="muted-sub">${tr.date} • ${tr.operator}</small></div><strong>~₹${tr.fare}</strong></div>`).join('')
        : '<p class="muted-sub">Your saved trips history appears here.</p>';
    }
  }

  function addNotification(text) {
    const list = readJson(STORAGE.notifs, []);
    list.unshift({ text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), read: false });
    writeJson(STORAGE.notifs, list.slice(0, 12));
    renderNotifications();
  }

  function renderNotifications() {
    let list = readJson(STORAGE.notifs, []);
    if (!list.length) {
      list = [
        { text: 'Welcome to TN PAYANAM! All 38 districts & 400+ towns loaded.', time: 'Now', read: false },
        { text: 'Reminder: Book Pongal & Deepavali buses 30 days ahead to avoid surge fares.', time: 'Tip', read: false }
      ];
      writeJson(STORAGE.notifs, list);
    }
    const unread = list.filter(n => !n.read).length;
    const badge = document.getElementById('notif-badge');
    if (badge) badge.textContent = unread;
    const box = document.getElementById('notif-list');
    if (box) {
      box.innerHTML = list.map(n => `
        <div class="mini-item">
          <div>${n.read ? '' : '<strong>• </strong>'}${n.text}<br><small class="muted-sub">${n.time}</small></div>
        </div>
      `).join('');
    }
  }

  // ---------- Static Rich Sections ----------
  function renderStaticSections() {
    const fest = document.getElementById('festivals-grid');
    if (fest) {
      fest.innerHTML = window.TN_DATA.FESTIVALS.map(f => `
        <div class="festival-card">
          <span class="crowd-high">${f.crowd} CROWD</span>
          <h3>${f.name}</h3>
          <small class="muted-sub">${f.ta} • <strong>${f.date}</strong></small>
          <p style="margin:4px 0;font-size:0.86rem;">${f.tip}</p>
          <button type="button" class="btn btn-outline-primary btn-sm" data-remind-fest="${f.name}|${f.date}">🔔 Set Reminder</button>
        </div>
      `).join('');
      fest.querySelectorAll('[data-remind-fest]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [n, d] = btn.dataset.remindFest.split('|');
          addNotification(`Advance booking reminder set for ${n} (${d}).`);
          toast(`Reminder saved for ${n}!`, 'success');
        });
      });
    }

    const wList = document.getElementById('women-free-list');
    if (wList) wList.innerHTML = window.TN_DATA.WOMEN_FREE_INFO.map(x => `<li>${x}</li>`).join('');
    const sList = document.getElementById('student-concession-list');
    if (sList) sList.innerHTML = window.TN_DATA.STUDENT_CONCESSION_INFO.map(x => `<li>${x}</li>`).join('');

    const faq = document.getElementById('faq-list');
    if (faq) {
      faq.innerHTML = window.TN_DATA.FAQS.map((item, i) => `
        <div class="faq-item">
          <button type="button" class="faq-q" data-faq-idx="${i}"><span>${item.q}</span><span>+</span></button>
          <div class="faq-a hidden" id="faq-a-${i}">${item.a}</div>
        </div>
      `).join('');
      faq.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
          const ans = document.getElementById(`faq-a-${btn.dataset.faqIdx}`);
          if (ans) ans.classList.toggle('hidden');
        });
      });
    }
    renderFeedbackHistory();
  }

  function renderFeedbackHistory() {
    const box = document.getElementById('feedback-history');
    if (!box) return;
    const list = readJson(STORAGE.feedback, []);
    box.innerHTML = list.map(f => `<div class="mini-item"><div><strong>${f.type}</strong><br><small>${f.msg}</small></div><small class="muted-sub">${f.date}</small></div>`).join('');
  }

  // ---------- Auth UI Wiring ----------
  function showAppForUser(user) {
    document.getElementById('auth-screen').classList.add('hidden');
    document.getElementById('app-shell').classList.remove('hidden');

    const initial = (user.name || 'T').charAt(0).toUpperCase();
    document.getElementById('nav-user-initial').textContent = initial;
    document.getElementById('dash-user-name').textContent = user.name || 'Traveller';
    document.getElementById('profile-avatar-lg').textContent = initial;
    document.getElementById('profile-name-display').textContent = user.name || 'Traveller';
    document.getElementById('profile-email-display').textContent = user.email || '';
    document.getElementById('prof-name').value = user.name || '';
    document.getElementById('prof-phone').value = user.phone || '';
    document.getElementById('prof-home').value = user.homeTown || '';

    if (window.PayaniAI) window.PayaniAI.onLoginFreshStart();
    switchView('dashboard');
    runSearch(STATE.fromTown, STATE.toTown, STATE.date, false);
  }

  function showAuthScreen() {
    document.getElementById('app-shell').classList.add('hidden');
    document.getElementById('auth-screen').classList.remove('hidden');
    document.getElementById('payani-drawer').classList.add('hidden');
    // Reset auth forms cleanly back to Login tab on logout
    document.querySelectorAll('.auth-tab').forEach(t => {
      const isLogin = t.dataset.authTab === 'login';
      t.classList.toggle('active', isLogin);
      t.setAttribute('aria-selected', isLogin ? 'true' : 'false');
    });
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('signup-form').classList.add('hidden');
    document.getElementById('forgot-form').classList.add('hidden');
    document.getElementById('login-form').reset();
    document.getElementById('signup-form').reset();
    document.getElementById('forgot-form').reset();
    ['login-error', 'signup-error', 'forgot-error', 'forgot-msg'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '';
    });
  }

  function bindAuthEvents() {
    const tabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const forgotForm = document.getElementById('forgot-form');

    function setTab(mode) {
      tabs.forEach(t => t.classList.toggle('active', t.dataset.authTab === mode));
      loginForm.classList.toggle('hidden', mode !== 'login');
      signupForm.classList.toggle('hidden', mode !== 'signup');
      forgotForm.classList.toggle('hidden', mode !== 'forgot');
      ['login-error', 'signup-error', 'forgot-error', 'forgot-msg'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = '';
      });
    }

    tabs.forEach(t => t.addEventListener('click', () => setTab(t.dataset.authTab)));
    document.getElementById('open-forgot-btn').addEventListener('click', () => setTab('forgot'));
    document.getElementById('back-to-login-btn').addEventListener('click', () => setTab('login'));

    document.querySelectorAll('[data-toggle-pw]').forEach(btn => {
      btn.addEventListener('click', () => {
        const inp = document.getElementById(btn.dataset.togglePw);
        if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
      });
    });

    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const res = window.TN_AUTH.login({
        email: document.getElementById('login-email').value,
        password: document.getElementById('login-password').value,
        remember: document.getElementById('login-remember').checked
      });
      if (!res.ok) {
        document.getElementById('login-error').textContent = res.error;
        return;
      }
      toast(`Welcome back, ${res.user.name}!`, 'success');
      showAppForUser(res.user);
    });

    signupForm.addEventListener('submit', e => {
      e.preventDefault();
      const res = window.TN_AUTH.signUp({
        name: document.getElementById('signup-name').value,
        email: document.getElementById('signup-email').value,
        phone: document.getElementById('signup-phone').value,
        password: document.getElementById('signup-password').value,
        confirmPassword: document.getElementById('signup-confirm').value
      });
      if (!res.ok) {
        document.getElementById('signup-error').textContent = res.error;
        return;
      }
      toast(`Account created! Vanakkam, ${res.user.name}!`, 'success');
      showAppForUser(res.user);
    });

    forgotForm.addEventListener('submit', e => {
      e.preventDefault();
      const res = window.TN_AUTH.resetPassword({
        email: document.getElementById('forgot-email').value,
        newPassword: document.getElementById('forgot-new-pw').value
      });
      if (!res.ok) {
        document.getElementById('forgot-error').textContent = res.error;
        return;
      }
      document.getElementById('forgot-error').textContent = '';
      document.getElementById('forgot-msg').textContent = 'Password updated! You can now sign in with your new password.';
    });

    const doLogout = () => {
      window.TN_AUTH.logout();
      showAuthScreen();
      toast('Logged out. Payani AI chat history deleted.');
    };
    document.getElementById('logout-btn').addEventListener('click', doLogout);
    document.getElementById('mobile-logout-btn').addEventListener('click', doLogout);
    document.getElementById('settings-logout-btn').addEventListener('click', doLogout);
  }

  // ---------- Init Everything ----------
  function init() {
    applyTheme(STATE.theme);
    const totalTownsEl = document.getElementById('stat-towns');
    if (totalTownsEl) totalTownsEl.textContent = window.TN_DATA.ALL_TOWNS.length;

    // Mount unified 38-district dual-mode dropdown on ALL From/To boxes!
    STATE.combos.dashFrom = createDistrictCombo('dash-from-slot', 'from_label', STATE.fromTown);
    STATE.combos.dashTo = createDistrictCombo('dash-to-slot', 'to_label', STATE.toTown);
    STATE.combos.mainFrom = createDistrictCombo('main-from-slot', 'from_label', STATE.fromTown);
    STATE.combos.mainTo = createDistrictCombo('main-to-slot', 'to_label', STATE.toTown);
    STATE.combos.localFrom = createDistrictCombo('local-from-slot', 'from_label', STATE.fromTown);
    STATE.combos.localTo = createDistrictCombo('local-to-slot', 'to_label', STATE.toTown);
    STATE.combos.retFrom = createDistrictCombo('return-from-slot', 'from_label', STATE.fromTown);
    STATE.combos.retTo = createDistrictCombo('return-to-slot', 'to_label', STATE.toTown);

    // Default dates
    ['dash-date', 'main-date', 'return-out-date'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = STATE.date;
    });
    const retIn = document.getElementById('return-in-date');
    if (retIn) retIn.value = tomorrowIso(3);

    populateOperatorFilter();
    renderPopularChips();
    renderDistrictChips();
    renderStaticSections();
    renderRecentAndFavs();
    renderWalletAndTrips();
    renderNotifications();
    applyLanguage(STATE.lang);

    // Theme & Language toggles
    const toggleTheme = () => applyTheme(STATE.theme === 'dark' ? 'light' : 'dark');
    const toggleLang = () => applyLanguage(STATE.lang === 'ta' ? 'en' : 'ta');
    ['theme-toggle', 'auth-theme-toggle', 'settings-theme-btn'].forEach(id => document.getElementById(id)?.addEventListener('click', toggleTheme));
    ['lang-toggle', 'auth-lang-toggle', 'settings-lang-btn'].forEach(id => document.getElementById(id)?.addEventListener('click', toggleLang));

    // Nav links & mobile menu
    document.getElementById('nav-brand-btn').addEventListener('click', () => switchView('dashboard'));
    document.getElementById('profile-btn').addEventListener('click', () => switchView('profile'));
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      document.getElementById('mobile-nav-drawer').classList.toggle('hidden');
    });
    document.querySelectorAll('[data-view]').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    document.body.addEventListener('click', e => {
      const jump = e.target.closest('[data-view-jump]');
      if (jump) {
        switchView(jump.dataset.viewJump);
        return;
      }
      if (e.target.closest('[data-open-chat]')) {
        document.getElementById('payani-drawer').classList.remove('hidden');
        if (window.PayaniAI) window.PayaniAI.onLoginFreshStart();
      }
    });

    // Search forms & swap buttons
    function hookSwap(btnId, cA, cB) {
      document.getElementById(btnId)?.addEventListener('click', () => {
        const a = cA.getTown();
        const b = cB.getTown();
        cA.setTown(b);
        cB.setTown(a);
      });
    }
    hookSwap('dash-swap-btn', STATE.combos.dashFrom, STATE.combos.dashTo);
    hookSwap('main-swap-btn', STATE.combos.mainFrom, STATE.combos.mainTo);
    hookSwap('local-swap-btn', STATE.combos.localFrom, STATE.combos.localTo);
    hookSwap('return-swap-btn', STATE.combos.retFrom, STATE.combos.retTo);

    document.getElementById('dash-search-form').addEventListener('submit', e => {
      e.preventDefault();
      runSearch(STATE.combos.dashFrom.getTown(), STATE.combos.dashTo.getTown(), document.getElementById('dash-date').value, true);
    });
    document.getElementById('main-search-form').addEventListener('submit', e => {
      e.preventDefault();
      runSearch(STATE.combos.mainFrom.getTown(), STATE.combos.mainTo.getTown(), document.getElementById('main-date').value, false);
    });
    document.getElementById('local-search-form').addEventListener('submit', e => {
      e.preventDefault();
      runLocalSearch(STATE.combos.localFrom.getTown(), STATE.combos.localTo.getTown());
    });
    document.getElementById('return-search-form').addEventListener('submit', e => {
      e.preventDefault();
      renderReturnPlan(
        STATE.combos.retFrom.getTown(),
        STATE.combos.retTo.getTown(),
        document.getElementById('return-out-date').value,
        document.getElementById('return-in-date').value
      );
    });

    // Filters live update
    ['filter-type', 'filter-operator', 'filter-sort', 'filter-budget'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => {
        if (STATE.currentRoute) renderFilteredResults(STATE.currentRoute);
      });
    });
    document.querySelectorAll('.amenity-chk').forEach(chk => {
      chk.addEventListener('change', () => {
        if (STATE.currentRoute) renderFilteredResults(STATE.currentRoute);
      });
    });

    // Save favourite, WhatsApp share, Clear recent
    document.getElementById('fav-current-route-btn').addEventListener('click', () => {
      if (!STATE.currentRoute) return;
      const favs = readJson(STORAGE.favs, []);
      const key = `${STATE.currentRoute.fromTown.name}->${STATE.currentRoute.toTown.name}`;
      if (favs.some(f => f.key === key)) {
        writeJson(STORAGE.favs, favs.filter(f => f.key !== key));
        toast('Removed from Favourites.');
      } else {
        favs.unshift({ key, from: STATE.currentRoute.fromTown.name, to: STATE.currentRoute.toTown.name });
        writeJson(STORAGE.favs, favs.slice(0, 12));
        toast('Saved to Favourite Routes!', 'success');
      }
      renderRecentAndFavs();
      updateFavButtonState();
    });

    document.getElementById('whatsapp-share-btn').addEventListener('click', () => {
      if (!STATE.currentRoute) return;
      const r = STATE.currentRoute;
      const msg = `TN PAYANAM Bus Info (approx): ${r.fromTown.name} → ${r.toTown.name} on ${r.date} | Distance: ~${r.distanceKm} km via ${r.highway} | Time: ~${r.durationText} | Fare from ~₹${r.compare.tnstc} | Toll ~₹${r.totalToll}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });

    document.getElementById('clear-recent-btn').addEventListener('click', () => {
      writeJson(STORAGE.recent, []);
      renderRecentAndFavs();
    });

    // Weather refresh & Nearby bus stand
    document.getElementById('refresh-weather-btn').addEventListener('click', () => {
      if (STATE.currentRoute) refreshWeather(STATE.currentRoute.toTown);
    });
    document.getElementById('nearby-stand-btn').addEventListener('click', () => {
      const box = document.getElementById('nearby-stand-result');
      box.classList.remove('hidden');
      box.textContent = 'Detecting your location...';
      window.TN_MAP_WEATHER.findNearbyBusStand(res => {
        if (!res.ok) {
          box.textContent = res.error;
          return;
        }
        box.innerHTML = `📍 Closest major hub: <strong>${res.stand.name}, ${res.stand.district}</strong> (~${res.distanceKm} km away) — <a href="${res.mapsUrl}" target="_blank" rel="noopener noreferrer">View nearby bus stands on Google Maps ↗</a>`;
      });
    });

    // Wallet sample ticket button
    document.getElementById('add-demo-ticket-btn').addEventListener('click', () => {
      if (STATE.currentRoute && STATE.currentRoute.buses.length) {
        addTicketToWallet(STATE.currentRoute, STATE.currentRoute.buses[0]);
      }
    });

    // Notifications Modal
    document.getElementById('notif-btn').addEventListener('click', () => document.getElementById('notif-modal').classList.remove('hidden'));
    document.getElementById('close-notif-modal').addEventListener('click', () => document.getElementById('notif-modal').classList.add('hidden'));
    document.getElementById('mark-notifs-read').addEventListener('click', () => {
      const list = readJson(STORAGE.notifs, []).map(n => ({ ...n, read: true }));
      writeJson(STORAGE.notifs, list);
      renderNotifications();
    });

    // Feedback form
    document.getElementById('feedback-form').addEventListener('submit', e => {
      e.preventDefault();
      const list = readJson(STORAGE.feedback, []);
      list.unshift({
        type: document.getElementById('fb-type').value,
        msg: document.getElementById('fb-msg').value.trim(),
        date: new Date().toLocaleDateString()
      });
      writeJson(STORAGE.feedback, list.slice(0, 10));
      document.getElementById('fb-msg').value = '';
      renderFeedbackHistory();
      toast('Thank you! Feedback saved locally.', 'success');
    });

    // Profile form & clear chat button
    document.getElementById('profile-form').addEventListener('submit', e => {
      e.preventDefault();
      const res = window.TN_AUTH.updateProfile({
        name: document.getElementById('prof-name').value,
        phone: document.getElementById('prof-phone').value,
        homeTown: document.getElementById('prof-home').value
      });
      if (res.ok) {
        showAppForUser(res.user);
        toast('Profile updated!', 'success');
      }
    });
    document.getElementById('settings-clear-chat-btn').addEventListener('click', () => {
      if (window.PayaniAI) window.PayaniAI.clearHistory(false);
    });

    // Auth & Payani AI init
    bindAuthEvents();
    if (window.PayaniAI) window.PayaniAI.init();

    // Check existing session
    const session = window.TN_AUTH.getSession();
    if (session) showAppForUser(session);
    else showAuthScreen();
  }

  window.TN_APP = {
    toast,
    switchView,
    runSearch,
    applyRouteFromAI: (fromTown, toTown, opts) => {
      if (opts && opts.type) {
        const typeSel = document.getElementById('filter-type');
        if (typeSel) typeSel.value = opts.type;
      }
      if (opts && opts.budget) {
        const bEl = document.getElementById('filter-budget');
        if (bEl) bEl.value = String(opts.budget);
      }
      runSearch(fromTown, toTown, STATE.date, true);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
