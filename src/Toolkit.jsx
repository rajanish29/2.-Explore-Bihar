import { useState } from "react";

const PLACES = {
  "Bodh Gaya": [24.6961, 84.9869], "Nalanda University": [25.1357, 85.443], Rajgir: [25.0286, 85.42],
  Patna: [25.5941, 85.1376], Vaishali: [25.9957, 85.125], Vikramshila: [25.3125, 87.2756],
  "Valmiki National Park": [27.38, 84.08], Pawapuri: [25.1089, 85.5253], "Kesaria Stupa": [26.3445, 84.8575],
  "Barabar Caves": [25.005, 85.0611], "Rohtas Fort": [24.9518, 84.0291], "Kakolat Waterfall": [24.72, 85.55],
  "Mundeshwari Temple": [25.0, 83.62], "Patna Sahib": [25.6107, 85.196], "Bihar Museum": [25.602, 85.109],
};

function km(a, b) {
  const R = 6371, rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b[0] - a[0]), dLon = rad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const TIPS = [
  "Keep a photo ID and a copy of your tickets with you.",
  "Carry drinking water and sun protection, especially in summer.",
  "Check the weather section before you leave.",
  "Respect temple and monastery customs. Cover your head in gurdwaras and remove shoes where asked.",
  "Use licensed guides and official ticket counters.",
  "Be careful near waterfalls and rivers. Rocks can be slippery and water can be deep.",
  "In forests and wildlife areas, follow the rules and use only authorised safaris.",
  "Save emergency numbers: 112, 108 and the tourist helpline 1363.",
  "Share your travel plan and live location with family or friends.",
  "Avoid travelling alone at night in isolated places.",
];

const PACK = ["ID card", "Phone charger", "Water bottle", "Medicines", "Cash and UPI", "Sunscreen and cap", "Comfortable shoes", "Light rain jacket"];

export default function Toolkit({ t = {} }) {
  const names = Object.keys(PLACES);
  const [from, setFrom] = useState("Patna");
  const [to, setTo] = useState("Bodh Gaya");
  const [checked, setChecked] = useState({});

  const direct = Math.round(km(PLACES[from], PLACES[to]));
  const matrix = names
    .filter((n) => n !== from)
    .map((n) => [n, Math.round(km(PLACES[from], PLACES[n]))])
    .sort((a, b) => a[1] - b[1]);
  const dirUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from + " Bihar India")}&destination=${encodeURIComponent(to + " Bihar India")}&travelmode=driving`;

  return (
    <section id="toolkit" className="tk">
      <style>{`
        .tk { max-width: 1180px; margin: auto; padding: 50px 24px; }
        .tk h2 { font-size: 30px; margin: 0 0 8px; }
        .tk-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-top: 20px; }
        .tk-card { background: #fff; border: 1px solid #e0e8f1; border-radius: 16px; padding: 22px; box-shadow: 0 8px 24px #12324f08; }
        .tk-card select { width: 100%; padding: 12px; border: 1px solid #cbd8e6; border-radius: 10px; font: inherit; background: #fff; color: #12324f; margin: 6px 0 12px; }
        .tk-big { font-size: 28px; font-weight: 800; color: #125ca1; margin: 8px 0; }
        .tk-row { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #e3ebf3; font-size: 14px; }
        .tk-link { display: block; margin: 8px 0; }
        .tourism.dark .tk-card { background: #19283c; border-color: #34465e; }
        .tourism.dark .tk-card select { background: #101a28; color: #e7eef8; border-color: #526780; }
        .tourism.dark .tk-row { border-color: #34465e; }
        .tourism.dark .tk-big { color: #b9ddff; }
      `}</style>

      <h2>{t.toolkitTitle || "Travel Toolkit"}</h2>
      <p className="muted">Plan your route, find transport and travel safely.</p>

      <div className="tk-grid">
        <div className="tk-card">
          <h3>Smart route and distance</h3>
          <label>From
            <select value={from} onChange={(e) => setFrom(e.target.value)}>{names.map((n) => <option key={n}>{n}</option>)}</select>
          </label>
          <label>To
            <select value={to} onChange={(e) => setTo(e.target.value)}>{names.map((n) => <option key={n}>{n}</option>)}</select>
          </label>
          <div className="tk-big">≈ {direct} km</div>
          <p className="muted" style={{ fontSize: 13 }}>Straight-line distance. Road distance and time are usually longer, so open the map for the real route.</p>
          <a className="button" href={dirUrl} target="_blank" rel="noopener noreferrer">Open route in Google Maps</a>
        </div>

        <div className="tk-card">
          <h3>Distance from {from}</h3>
          <div style={{ maxHeight: 300, overflowY: "auto" }}>
            {matrix.map(([n, d]) => (
              <div className="tk-row" key={n}><span>{n}</span><strong>{d} km</strong></div>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 12 }}>Nearest places are at the top. Distances are straight-line estimates.</p>
        </div>

        <div className="tk-card">
          <h3>Bus, train and local transport</h3>
          <p className="muted" style={{ fontSize: 13 }}>Live timetables and tickets come from the official sites. This demo does not show live data itself.</p>
          <a className="tk-link" href="https://bsrtc.bihar.gov.in/" target="_blank" rel="noopener noreferrer">🚌 BSRTC bus booking and routes</a>
          <a className="tk-link" href="https://www.irctc.co.in/" target="_blank" rel="noopener noreferrer">🚆 IRCTC train tickets</a>
          <a className="tk-link" href="https://enquiry.indianrail.gov.in/" target="_blank" rel="noopener noreferrer">🕒 Indian Railways enquiry (live running status)</a>
          <a className="tk-link" href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer">🗺️ Google Maps (local transit)</a>
        </div>

        <div className="tk-card">
          <h3>Packing checklist</h3>
          {PACK.map((p) => (
            <label key={p} style={{ display: "block", margin: "6px 0" }}>
              <input type="checkbox" checked={!!checked[p]} onChange={() => setChecked({ ...checked, [p]: !checked[p] })} /> {p}
            </label>
          ))}
          <p className="muted">{Object.values(checked).filter(Boolean).length} of {PACK.length} packed</p>
        </div>

        <div className="tk-card" style={{ gridColumn: "1 / -1" }}>
          <h3>Travel safety and advice</h3>
          <ul>{TIPS.map((x) => <li key={x}>{x}</li>)}</ul>
          <a className="button" href="tel:1363">Tourist helpline 1363</a>
        </div>
      </div>
    </section>
  );
}
