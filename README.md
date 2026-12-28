# TN PAYANAM — Tamil Nadu Bus Finder & Travel Guide

<p align="center">
  <img src="logo.png" alt="TN PAYANAM Logo" width="220">
</p>

<p align="center">
  <strong>தமிழ்நாடு பேருந்து பயணம்</strong><br>
  A responsive, zero-backend bus finder and travel assistant covering <strong>all 38 districts and 400+ towns</strong> of Tamil Nadu — built with pure <strong>HTML, CSS, and JavaScript</strong>.
</p>

> **Note:** Sample bus timings, fares, halt stands, and toll charges are realistic estimates clearly marked as **`approx`**. Live seat selection and final booking open on official partner portals (**redBus**, **AbhiBus**, and **TNSTC**).

---

## Features

- **All 38 Tamil Nadu Districts & 400+ Towns:** Complete dual-mode From/To selector — either type 2+ letters to filter or click and scroll through every district grouped clearly (e.g., *Udumalpet, Palladam, Dharapuram, Kangeyam* under Tiruppur; *Pollachi, Valparai, Mettupalayam* under Coimbatore).
- **Smart Route Engine (`js/routes-engine.js`):**
  - 16 operators: TNSTC, SETC, KPN, Parveen, SRS, SRM, Jabbar, YBM, Rathimeena, ABT X Travels, Kallada, Orange Travels, VRL, Sharma, Universal, and Local Town Bus.
  - Bus types (AC Sleeper, Non-AC Sleeper, Semi-Sleeper, Seater), amenities filters (Charging, Blanket, Water Bottle, WiFi), and instant preview photo switching.
  - Connecting bus guidance via the nearest major bus stand when searching smaller towns.
- **Interactive Maps, Tolls, Halts & Weather (`js/map-weather.js`):**
  - Embedded Google Maps directions iframe (always appending `, Tamil Nadu`) with a backup Google Maps app link.
  - Highway corridor identification (`NH-44`, `NH-544`, `NH-45`, `NH-48`, `NH-83`, `NH-81`, `NH-38`, `NH-49`, `ECR`), intermediate halt stands, toll plaza fees, and boarding/dropping points.
  - Live destination weather via the free **Open-Meteo API** using each town's exact coordinates (no silent fallback to Chennai).
  - Nearby bus stand finder using browser Geolocation.
- **Payani AI Chatbot (`js/chatbot.js`):**
  - Uses `payani-ai.png` avatar across the floating button, header, and every bot message.
  - Understands **English, Tamil (தமிழ்), and Tanglish** with spelling variation support (*Udumalpet/Udumalaipettai*, *Kovai/Coimbatore*, *Trichy/Tiruchirappalli*).
  - Parses natural queries like *"Coimbatore to Chennai night AC bus under 1000"*, auto-fills the search form, updates the map/weather/bus list, and remembers context for follow-ups.
  - Web Speech API voice input (`ta-IN` / `en-IN`) + SpeechSynthesis spoken output.
  - Chat history is completely deleted on logout.
- **Booking, Planning & Travel Info:**
  - Pre-filled **Book Now** links for redBus, AbhiBus, and TNSTC.
  - Side-by-side **Price Compare**, **Seat Finder**, **Return Trip Planner**, **Local Town Bus Search**, **Ticket Wallet**, **My Trips**, **PNR & Live Track links**, **Cancel/Refund Rules**.
  - **Festival Calendar** with reminders, **Vidiyal Payanam (Women's Free Bus)** & **Student Concession** guides, **TNSTC Helplines**, **Help/FAQ**, **Feedback form**, and **WhatsApp Share**.
- **UI/UX & Auth:**
  - Maroon red, emerald green, and golden yellow brand theme matched to `logo.png`.
  - **Dark / Light Mode** and full **Tamil / English** language toggle.
  - Client-side Login, Sign Up, Forgot Password, Profile & Settings stored in `localStorage`.

---

## Project Structure

```text
TN PAYANAM/
├── index.html
├── css/
│   ├── styles.css
│   └── components.css
├── js/
│   ├── tn-towns.js        # All 38 districts, 400+ towns, aliases, unique photos
│   ├── routes-engine.js   # Operators, fares, highways, tolls, halts, booking URLs
│   ├── auth.js            # Login, signup, reset password, logout (wipes chat)
│   ├── map-weather.js     # Google Maps embed, Geolocation, Open-Meteo weather
│   ├── chatbot.js         # Payani AI (Tamil/English/Tanglish + Voice)
│   └── app.js             # Main controller, i18n, dual-mode 38-district dropdown
├── logo.png
├── payani-ai.png
└── README.md
```

---

## Tech Stack

- **HTML5** (Semantic structure, ARIA attributes)
- **CSS3** (Custom properties, CSS Grid, Flexbox, Dark/Light themes, mobile-first design)
- **Vanilla JavaScript (ES6+)** (Zero frameworks, zero build step)
- **APIs & Services:** Open-Meteo Weather API (free, no key), Google Maps Directions Embed, Web Speech API & SpeechSynthesis

---

## How to Run Locally

1. Clone or download this folder.
2. Open with a local server (recommended so `fetch` and voice features behave consistently):
   - **VS Code Live Server:** Right-click `index.html` → *Open with Live Server*
   - **Python:**
     ```bash
     python -m http.server 8000
     ```
     Then visit `http://localhost:8000`
3. Create an account on the Sign Up tab (stored locally in `localStorage`) and explore the dashboard!

---

## How to Deploy on GitHub Pages

1. Create a new public repository on GitHub (e.g., `tn-payanam`).
2. Push all files keeping the exact folder structure:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: TN PAYANAM bus finder"
   git branch -M main
   git remote add origin https://github.com/<your-username>/tn-payanam.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, pick **`main`** and **`/ (root)`**, and click **Save**.
5. After ~1 minute, your site will be live at `https://<your-username>.github.io/tn-payanam/`.

---

## Screenshots

| Login Screen | Dashboard & Popular Routes |
| :---: | :---: |
| *Add screenshot here (`screenshots/login.png`)* | *Add screenshot here (`screenshots/dashboard.png`)* |

| Search Results & Bus Preview | Payani AI (Mobile & Desktop) |
| :---: | :---: |
| *Add screenshot here (`screenshots/search.png`)* | *Add screenshot here (`screenshots/payani-ai.png`)* |

---

## Disclaimer

This is a 1st-year student portfolio project. All sample bus schedules, ticket prices, halt stand timings, and toll charges are approximate (`approx`). Always confirm live availability and fares on official portals before travel.
