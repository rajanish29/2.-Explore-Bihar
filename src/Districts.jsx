import { useEffect, useState } from "react";
import { DISTRICTS } from "./districts.js";

const wtxt = (c) => c === 0 ? "Clear" : c <= 2 ? "Partly cloudy" : c === 3 ? "Overcast" : (c === 45 || c === 48) ? "Fog" : (c >= 51 && c <= 67) ? "Rain" : (c >= 80 && c <= 82) ? "Showers" : c >= 95 ? "Thunderstorm" : "Mixed";
const wico = (c) => c === 0 ? "☀️" : c <= 2 ? "⛅" : c === 3 ? "☁️" : (c === 45 || c === 48) ? "🌫️" : (c >= 51 && c <= 67) ? "🌧️" : (c >= 80 && c <= 82) ? "🌦️" : c >= 95 ? "⛈️" : "🌤️";

export default function Districts() {
  const [q, setQ] = useState("");
  const [div, setDiv] = useState("All");
  const [wx, setWx] = useState(null);
  const [err, setErr] = useState(false);
  const divisions = ["All", ...new Set(DISTRICTS.map((d) => d.division))];

  useEffect(() => {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + DISTRICTS.map((d) => d.lat).join(",") +
      "&longitude=" + DISTRICTS.map((d) => d.lon).join(",") +
      "&current=temperature_2m,weather_code&timezone=Asia%2FKolkata";
    fetch(url).then((r) => r.json())
      .then((data) => setWx(Array.isArray(data) ? data.map((d) => d.current) : null))
      .catch(() => setErr(true));
  }, []);

  const list = DISTRICTS.map((d, i) => ({ ...d, w: wx ? wx[i] : null }))
    .filter((d) => d.name.toLowerCase().includes(q.toLowerCase()) && (div === "All" || d.division === div));

  return (
    <section id="districts" className="content">
      <h2>All 38 districts of Bihar</h2>
      <p className="muted">Location, current weather and a short note for every district.</p>
      <div className="filters">
        <input type="search" aria-label="Search districts" placeholder="Search district..." value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="Division" value={div} onChange={(e) => setDiv(e.target.value)}>
          {divisions.map((x) => <option key={x}>{x}</option>)}
        </select>
      </div>
      <p className="muted">{list.length} districts shown</p>
      {err && <p>Weather could not be loaded.</p>}
      <div className="grid">
        {list.map((d) => (
          <article key={d.name}>
            <span className="tag">{d.division} division</span>
            <h3>{d.name}</h3>
            <p className="muted" style={{ margin: 0 }}>
              {d.w ? `${wico(d.w.weather_code)} ${Math.round(d.w.temperature_2m)}°C, ${wtxt(d.w.weather_code)}` : "Loading weather..."}
            </p>
            <p style={{ fontSize: 14 }}>{d.about}</p>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.name + " district Bihar India")}`} target="_blank" rel="noopener noreferrer">📍 Open on Google Maps</a>
          </article>
        ))}
      </div>
    </section>
  );
}
