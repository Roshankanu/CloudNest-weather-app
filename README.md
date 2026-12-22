# 🌤️ CloudNest Weather

A modern, responsive weather dashboard built with **React**, **Vite**, and the **OpenWeatherMap API**. Featuring dynamic weather-reactive themes, glassmorphism UI, live hourly and 5-day forecasts, geolocation detection, and smart weather recommendations.

> Crafted by **Roshan Kumar Kanu**

---

## ✨ Features

- **Dynamic Weather-Reactive UI:** Backgrounds and ambient effects shift automatically based on live conditions (`Clear Day`, `Clear Night`, `Cloudy`, `Rain`, `Thunderstorm`, `Snow`, and `Haze`).
- **Glassmorphism Design:** Translucent frosted cards, smooth transitions, crisp typography (`Plus Jakarta Sans`), and responsive layout across desktop and mobile devices.
- **Live Current Weather:** Displays temperature, feels-like temperature, high/low, humidity, wind speed & compass direction, atmospheric pressure, visibility, cloud cover, and sunrise/sunset times.
- **24-Hour & 5-Day Forecasts:** Horizontal hourly forecast strip with rain probability percentages alongside a visual 5-day temperature range forecast.
- **One-Click Geolocation:** Automatically detects and loads weather for your current location using the browser Geolocation API.
- **Unit Toggle (°C / °F):** Instantly converts temperatures and wind speeds across the entire dashboard.
- **Saved Favorite Cities:** Bookmark frequently checked cities into `localStorage` as quick-access chips.
- **Smart Weather Tips:** Context-aware advice for rain, storms, extreme heat, cold weather, or high humidity.

---

## 🛠️ Tech Stack

- **Frontend:** React, Vite
- **Styling:** Custom CSS (Glassmorphism, CSS Grid/Flexbox, CSS Animations)
- **API:** [OpenWeatherMap API](https://openweathermap.org/api) (`/weather` & `/forecast` endpoints)
- **State & Storage:** React Hooks (`useState`, `useEffect`) & browser `localStorage`

---

## 📂 Project Structure

```text
react-weather-project/
├── index.html          # Page title, inline SVG weather favicon, fonts & meta tags
├── package.json        # Dependencies and scripts
├── .env                # Environment variables (not committed to Git)
├── .gitignore
└── src/
    ├── main.jsx        # React entry point & global stylesheet import
    ├── index.css       # Weather-reactive themes & glassmorphism UI styles
    ├── App.jsx         # Root app wrapper
    ├── Weatherapp.jsx  # Main state, API fetching, geolocation & saved cities
    ├── SearchBox.jsx   # Search bar, GPS button & °C/°F unit toggle
    └── InfoBox.jsx     # Hero card, metrics grid, 5-day & 24-hour forecasts
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/react-weather-project.git
cd react-weather-project
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Get a free API key from [OpenWeatherMap](https://home.openweathermap.org/api_keys).

Create a `.env` file in the **root folder** (same level as `package.json`) and add your key with the `VITE_` prefix:

```env
VITE_WEATHER_API=your_openweathermap_api_key_here
```

> Make sure `.env` is listed in your `.gitignore` so your API key is never pushed to GitHub.

### 4. Run the development server

```bash
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`).

---

## 📦 Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 🌐 Deploying to Vercel

1. Push your project to GitHub (ensuring `.env` is ignored).
2. Import the repository into [Vercel](https://vercel.com/).
3. In **Project Settings → Environment Variables**, add:
   - **Key:** `VITE_WEATHER_API`
   - **Value:** `your_openweathermap_api_key_here`
4. Click **Deploy**.

---

## 🤝 Contributing

Feel free to fork this repository, open issues, or submit pull requests to suggest improvements or new features.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).