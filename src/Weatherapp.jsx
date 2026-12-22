import { useState, useEffect } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

const API_BASE = "https://api.openweathermap.org/data/2.5";
const API_KEY = import.meta.env.VITE_WEATHER_API;

function getThemeClass(info) {
  const c = (info.weatherMain || info.weather || "").toLowerCase();
  const nowSec = Math.floor(Date.now() / 1000);
  const isNight =
    info.sunrise && info.sunset ? nowSec < info.sunrise || nowSec > info.sunset : false;

  if (c.includes("thunder")) return "theme-storm";
  if (c.includes("rain") || c.includes("drizzle")) return "theme-rain";
  if (c.includes("snow")) return "theme-snow";
  if (c.includes("mist") || c.includes("haze") || c.includes("fog") || c.includes("smoke"))
    return "theme-haze";
  if (c.includes("cloud")) return "theme-cloudy";
  return isNight ? "theme-clear-night" : "theme-clear-day";
}

function summarizeDaily(list = []) {
  const buckets = {};
  list.forEach((item) => {
    const dayKey = item.dt_txt.split(" ")[0];
    if (!buckets[dayKey]) {
      buckets[dayKey] = {
        label: new Date(item.dt * 1000).toLocaleDateString([], { weekday: "short" }),
        min: item.main.temp_min,
        max: item.main.temp_max,
        condition: item.weather[0].main,
      };
    } else {
      buckets[dayKey].min = Math.min(buckets[dayKey].min, item.main.temp_min);
      buckets[dayKey].max = Math.max(buckets[dayKey].max, item.main.temp_max);
    }
  });
  return Object.values(buckets).slice(0, 5);
}

export default function Weatherapp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Delhi",
    country: "IN",
    temp: 18.05,
    tempMax: 18.05,
    tempMin: 18.05,
    humidity: 48,
    feelsLike: 17.16,
    weather: "haze",
    weatherMain: "Haze",
  });
  const [hourly, setHourly] = useState([]);
  const [daily, setDaily] = useState([]);
  const [unit, setUnit] = useState("metric");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [savedCities, setSavedCities] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("savedWeatherCities")) || ["Dharan", "Delhi", "Kathmandu"];
    } catch {
      return ["Dharan", "Delhi", "Kathmandu"];
    }
  });

  useEffect(() => {
    localStorage.setItem("savedWeatherCities", JSON.stringify(savedCities));
  }, [savedCities]);

  const fetchByParams = async (queryParams) => {
    setLoading(true);
    setError("");
    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`${API_BASE}/weather?${queryParams}&appid=${API_KEY}&units=metric`),
        fetch(`${API_BASE}/forecast?${queryParams}&appid=${API_KEY}&units=metric`),
      ]);

      if (!currentRes.ok) {
        throw new Error("City not found. Please check the spelling and try again.");
      }

      const currentData = await currentRes.json();
      const forecastData = forecastRes.ok ? await forecastRes.json() : { list: [] };

      setWeatherInfo({
        city: currentData.name,
        country: currentData.sys?.country,
        temp: currentData.main.temp,
        tempMax: currentData.main.temp_max,
        tempMin: currentData.main.temp_min,
        humidity: currentData.main.humidity,
        feelsLike: currentData.main.feels_like,
        weather: currentData.weather[0].description,
        weatherMain: currentData.weather[0].main,
        windSpeed: currentData.wind?.speed,
        windDeg: currentData.wind?.deg,
        pressure: currentData.main.pressure,
        visibility: currentData.visibility,
        clouds: currentData.clouds?.all,
        sunrise: currentData.sys?.sunrise,
        sunset: currentData.sys?.sunset,
        timezone: currentData.timezone || 0,
      });

      setHourly((forecastData.list || []).slice(0, 8));
      setDaily(summarizeDaily(forecastData.list || []));
    } catch (err) {
      setError(err.message || "Could not load weather data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchByParams("q=Delhi");
  }, []);

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchByParams(`lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`);
      },
      () => setError("Location permission denied. Please search a city manually.")
    );
  };

  const isSaved = savedCities.some(
    (c) => c.toLowerCase() === weatherInfo.city.toLowerCase()
  );

  const toggleSaveCity = () => {
    if (isSaved) {
      setSavedCities((prev) =>
        prev.filter((c) => c.toLowerCase() !== weatherInfo.city.toLowerCase())
      );
    } else {
      setSavedCities((prev) => [weatherInfo.city, ...prev].slice(0, 6));
    }
  };

  const themeClass = getThemeClass(weatherInfo);
  const showRain = themeClass === "theme-rain" || themeClass === "theme-storm";

  return (
    <div className={`app-shell ${themeClass}`}>
      <div className="ambient-orb orb-1" />
      <div className="ambient-orb orb-2" />
      {showRain && <div className="rain-layer" />}

      <main className="container">
        <SearchBox
          onSearchCity={(city) => fetchByParams(`q=${encodeURIComponent(city)}`)}
          onUseLocation={handleUseLocation}
          unit={unit}
          onToggleUnit={() => setUnit((u) => (u === "metric" ? "imperial" : "metric"))}
          loading={loading}
        />

        {savedCities.length > 0 && (
          <div className="saved-bar">
            {savedCities.map((city) => (
              <div
                key={city}
                className={`city-chip ${
                  city.toLowerCase() === weatherInfo.city.toLowerCase() ? "active" : ""
                }`}
                onClick={() => fetchByParams(`q=${encodeURIComponent(city)}`)}
              >
                <span>{city}</span>
                <span
                  className="chip-remove"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSavedCities((prev) => prev.filter((c) => c !== city));
                  }}
                  title="Remove city"
                >
                  ×
                </span>
              </div>
            ))}
          </div>
        )}

        {error && <div className="error-banner">{error}</div>}

        {loading && !hourly.length ? (
          <div className="glass loading-state">Loading live weather...</div>
        ) : (
          <InfoBox
            info={weatherInfo}
            hourly={hourly}
            daily={daily}
            unit={unit}
            isSaved={isSaved}
            onToggleSave={toggleSaveCity}
          />
        )}
      </main>
    </div>
  );
}