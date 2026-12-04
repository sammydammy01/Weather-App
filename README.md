# SkyCast — Multi-Page Weather App

A responsive React weather dashboard with three client-side routes, live weather retrieval, and a locally persisted temperature-unit preference.

## Features
- **React Router:** `/` weather dashboard, `/about` technology overview, and `/contact` accessible contact form.
- **Live weather:** Open-Meteo Forecast API returns current temperature, relative humidity, weather code, and wind speed for six selectable cities.
- **Persistent preference:** Celsius/Fahrenheit is stored in `localStorage` under `skycast-unit` and restored on reload.
- **Responsive UI:** desktop, tablet, and mobile layouts.
- **Resilient loading:** loading state, manual refresh, and a clearly identified sample-data fallback if the API is unavailable.

## API choice
The app uses the [Open-Meteo Forecast API](https://open-meteo.com/en/docs). It accepts latitude/longitude and requested current fields. No API key or environment variable is required for this educational demonstration. City coordinates are maintained in `src/services/weatherApi.js`.

## Local setup
Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). To create a production build:

```bash
npm run build
npm run preview
```

## Environment variables
No environment variables or API keys are required. `.env.example` is included to make this explicit. If the project is extended with a provider that requires a secret key, keep it out of source control and use a server-side proxy for secrets; Vite client variables are visible to browser users.

## Project structure

```text
src/
  components/Navbar.jsx
  pages/Home.jsx
  pages/About.jsx
  pages/Contact.jsx
  services/weatherApi.js
  App.jsx
  main.jsx
  styles.css
```

## Routes
| Route | Purpose |
|---|---|
| `/` | Weather dashboard and city selector |
| `/about` | Application stack and API explanation |
| `/contact` | Accessible Name, Email, and Message form (demo only) |

## Notes
The contact form validates required fields in the browser but does not transmit or store messages. When Open-Meteo cannot be reached, the dashboard displays sample values and a visible notice rather than implying that fallback values are live.
# Weather-App
# Weather-App
