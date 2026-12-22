import { useState } from "react";

export default function SearchBox({
  onSearchCity,
  onUseLocation,
  unit,
  onToggleUnit,
  loading,
}) {
  const [city, setCity] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = city.trim();
    if (!trimmed) return;
    onSearchCity(trimmed);
    setCity("");
  };

  return (
    <div className="top-bar">
      <div className="brand">
        <div className="brand-badge">🌤️</div>
        <div>
          <div className="brand-title">CloudNest</div>
          <div className="brand-sub">Weather by Roshan Kumar Kanu</div>
        </div>
      </div>

      <div className="search-controls">
        <form className="search-form" onSubmit={handleSubmit}>
          <input
            className="search-input"
            type="text"
            placeholder="Search city (e.g. Dharan, Delhi, Tokyo)..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            aria-label="City name"
          />se
          <button className="search-btn" type="submit" disabled={loading}>
            {loading ? "..." : "Search"}
          </button>
        </form>

        <button
          className="gps-btn"
          type="button"
          onClick={onUseLocation}
          title="Use my current location"
          aria-label="Use current location"
        >
          📍
        </button>

        <button
          className="unit-btn"
          type="button"
          onClick={onToggleUnit}
          title="Switch temperature unit"
        >
          °{unit === "metric" ? "C" : "F"}
        </button>
      </div>
    </div>
  );
}