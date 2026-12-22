function formatTemp(value, unit) {
  if (value === undefined || value === null) return "--";
  const num = unit === "metric" ? value : (value * 9) / 5 + 32;
  return `${Math.round(num)}°`;
}

function formatWind(speedMs, unit) {
  if (speedMs === undefined || speedMs === null) return "--";
  if (unit === "metric") return `${Math.round(speedMs * 3.6)} km/h`;
  return `${Math.round(speedMs * 2.237)} mph`;
}

function getWindDirection(deg) {
  if (deg === undefined || deg === null) return "";
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

function formatTime(unix, offsetSec = 0) {
  if (!unix) return "--:--";
  const date = new Date((unix + offsetSec) * 1000);
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

function getWeatherEmoji(condition = "", isNight = false) {
  const c = condition.toLowerCase();
  if (c.includes("thunder")) return "⛈️";
  if (c.includes("rain") || c.includes("drizzle")) return "🌧️";
  if (c.includes("snow")) return "❄️";
  if (c.includes("mist") || c.includes("haze") || c.includes("fog") || c.includes("smoke")) return "🌫️";
  if (c.includes("cloud")) return isNight ? "☁️" : "⛅";
  return isNight ? "🌙" : "☀️";
}

function getSmartAdvice(info) {
  const c = (info.weatherMain || info.weather || "").toLowerCase();
  if (c.includes("thunder")) return { icon: "⚡", text: "Thunderstorm alert — stay indoors, unplug sensitive electronics, and avoid open areas." };
  if (c.includes("rain") || c.includes("drizzle")) return { icon: "☂️", text: "Carry an umbrella or raincoat today. Roads may be slippery during commutes." };
  if (c.includes("snow")) return { icon: "🧣", text: "Snowy conditions ahead — dress in warm layers and watch out for icy paths." };
  if (info.temp >= 32) return { icon: "🥤", text: "Very warm right now — stay hydrated, wear light breathable clothes, and avoid peak midday sun." };
  if (info.temp <= 10) return { icon: "🧥", text: "Chilly weather outside — a jacket or hoodie will keep you comfortable." };
  if (info.humidity >= 80) return { icon: "💧", text: "High humidity levels — it may feel warmer or stickier than the actual temperature." };
  return { icon: "✨", text: "Pleasant conditions right now — great weather for outdoor walks, study breaks, or errands." };
}

export default function InfoBox({
  info,
  hourly = [],
  daily = [],
  unit,
  isSaved,
  onToggleSave,
}) {
  const nowSec = Math.floor(Date.now() / 1000);
  const isNight = info.sunrise && info.sunset ? nowSec < info.sunrise || nowSec > info.sunset : false;
  const emoji = getWeatherEmoji(info.weatherMain || info.weather, isNight);
  const advice = getSmartAdvice(info);

  const globalMin = daily.length ? Math.min(...daily.map((d) => d.min)) : info.tempMin;
  const globalMax = daily.length ? Math.max(...daily.map((d) => d.max)) : info.tempMax;
  const span = Math.max(globalMax - globalMin, 1);

  return (
    <>
      <div className="dashboard-grid">
        {/* Left: Hero Card */}
        <section className="glass hero-card">
          <div className="hero-header">
            <div>
              <h1 className="location-title">
                {info.city}
                {info.country ? `, ${info.country}` : ""}
              </h1>
              <p className="location-sub">
                {new Date().toLocaleDateString([], {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
                {" • "}Updated live
              </p>
            </div>
            <button className="save-btn" type="button" onClick={onToggleSave}>
              {isSaved ? "★ Saved" : "☆ Save city"}
            </button>
          </div>

          <div className="hero-temp-row">
            <div className="temp-left">
              <div className="weather-emoji">{emoji}</div>
              <div>
                <div className="temp-big">{formatTemp(info.temp, unit)}</div>
                <div className="condition-text">{info.weather}</div>
                <div className="high-low">
                  H: {formatTemp(info.tempMax, unit)} &nbsp;•&nbsp; L: {formatTemp(info.tempMin, unit)}
                </div>
              </div>
            </div>
          </div>

          <div className="advice-box">
            <span style={{ fontSize: "1.35rem" }}>{advice.icon}</span>
            <span>{advice.text}</span>
          </div>

          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-label">Feels Like</div>
              <div className="metric-value">{formatTemp(info.feelsLike, unit)}</div>
              <div className="metric-note">Apparent temp</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Humidity</div>
              <div className="metric-value">{info.humidity}%</div>
              <div className="metric-note">
                {info.humidity > 70 ? "Humid air" : info.humidity < 35 ? "Dry air" : "Comfortable"}
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Wind</div>
              <div className="metric-value">{formatWind(info.windSpeed, unit)}</div>
              <div className="metric-note">Direction: {getWindDirection(info.windDeg) || "Calm"}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Pressure</div>
              <div className="metric-value">{info.pressure ? `${info.pressure} hPa` : "--"}</div>
              <div className="metric-note">Atmospheric</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Visibility</div>
              <div className="metric-value">
                {info.visibility ? `${(info.visibility / 1000).toFixed(1)} km` : "--"}
              </div>
              <div className="metric-note">{info.visibility >= 8000 ? "Clear view" : "Reduced"}</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Cloud Cover</div>
              <div className="metric-value">{info.clouds !== undefined ? `${info.clouds}%` : "--"}</div>
              <div className="metric-note">Sky density</div>
            </div>
          </div>
        </section>

        {/* Right: 5-Day Forecast & Sun Times */}
        <aside className="glass forecast-card">
          <div className="section-title">📅 5-Day Forecast</div>
          <div className="daily-list">
            {daily.length > 0 ? (
              daily.map((day, idx) => {
                const widthPct = Math.max(18, Math.round(((day.max - day.min) / span) * 100));
                const leftPct = Math.round(((day.min - globalMin) / span) * 100);
                return (
                  <div className="daily-row" key={day.label}>
                    <div className="daily-day">{idx === 0 ? "Today" : day.label}</div>
                    <div style={{ fontSize: "1.25rem", textAlign: "center" }}>
                      {getWeatherEmoji(day.condition)}
                    </div>
                    <div className="daily-bar-wrap">
                      <div
                        className="daily-bar"
                        style={{
                          width: `${Math.min(100 - leftPct, widthPct)}%`,
                          marginLeft: `${leftPct}%`,
                        }}
                      />
                    </div>
                    <div className="daily-temps">
                      {formatTemp(day.max, unit)}
                      <span>{formatTemp(day.min, unit)}</span>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="location-sub">Search a city to load live 5-day data.</p>
            )}
          </div>

          <div className="sun-row">
            <div className="sun-box">
              <span style={{ fontSize: "1.35rem" }}>🌅</span>
              <div>
                <div className="sun-label">Sunrise</div>
                <div className="sun-time">{formatTime(info.sunrise, info.timezone)}</div>
              </div>
            </div>
            <div className="sun-box">
              <span style={{ fontSize: "1.35rem" }}>🌇</span>
              <div>
                <div className="sun-label">Sunset</div>
                <div className="sun-time">{formatTime(info.sunset, info.timezone)}</div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom: 24-Hour Strip */}
      {hourly.length > 0 && (
        <section className="glass hourly-card">
          <div className="section-title">🕒 Next 24 Hours</div>
          <div className="hourly-strip">
            {hourly.map((slot) => (
              <div className="hour-pill" key={slot.dt}>
                <div className="hour-time">
                  {formatTime(slot.dt, info.timezone)}
                </div>
                <div className="hour-icon">
                  {getWeatherEmoji(slot.weather?.[0]?.main, slot.sys?.pod === "n")}
                </div>
                <div className="hour-temp">{formatTemp(slot.main.temp, unit)}</div>
                <div className="hour-rain">
                  {slot.pop > 0 ? `💧 ${Math.round(slot.pop * 100)}%` : "Dry"}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}