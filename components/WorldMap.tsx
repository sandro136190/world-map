"use client";

import { useState } from "react";
import WorldMap from "react-svg-worldmap";

const countryInfo: Record<string, any> = {
  us: {
    name: "United States",
    region: "North America",
    info: "Large country with 50 states, major tech + entertainment hub."
  },
  ca: {
    name: "Canada",
    region: "North America",
    info: "Second-largest country by land area, known for nature and cold climate."
  },
  br: {
    name: "Brazil",
    region: "South America",
    info: "Largest country in South America, famous for Amazon rainforest."
  },
  gb: {
    name: "United Kingdom",
    region: "Europe",
    info: "Island nation with England, Scotland, Wales, and Northern Ireland."
  },
  fr: {
    name: "France",
    region: "Europe",
    info: "Known for Paris, fashion, art, and cuisine."
  },
  de: {
    name: "Germany",
    region: "Europe",
    info: "Strong economy, engineering, and automotive industry."
  },
  it: {
    name: "Italy",
    region: "Europe",
    info: "Famous for history, Rome, pizza, and art."
  },
  es: {
    name: "Spain",
    region: "Europe",
    info: "Known for culture, football, and warm climate."
  },
  cn: {
    name: "China",
    region: "Asia",
    info: "One of the oldest civilizations and largest populations."
  },
  jp: {
    name: "Japan",
    region: "Asia",
    info: "Tech leader, anime culture, and advanced cities."
  },
  in: {
    name: "India",
    region: "Asia",
    info: "Massive population, diverse culture, fast-growing tech sector."
  },
  au: {
    name: "Australia",
    region: "Oceania",
    info: "Island continent with unique wildlife and cities like Sydney."
  },
  ge: {
    name: "Georgia",
    region: "Europe/Asia",
    info: "Country in the Caucasus, known for mountains and rich history."
  }
};

export default function Map() {
  const [selected, setSelected] = useState<any>(null);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        position: "relative",
        background: "#0b1220"
      }}
    >
      {/* 🌍 MAP */}
      <WorldMap
        size="responsive"
        color="#94a3b8"
        data={[]}
        onClickFunction={(country) => {
          const code = country.countryCode?.toLowerCase();
          setSelected({
            code,
            ...countryInfo[code]
          });
        }}
      />

      {/* 📦 INFO PANEL */}
      {selected && (
        <div
          style={{
            position: "absolute",
            bottom: 20,
            right: 20,
            background: "#111827",
            color: "white",
            padding: "16px",
            borderRadius: "12px",
            width: "260px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.4)"
          }}
        >
          <div style={{ fontSize: "18px", fontWeight: 700 }}>
            {selected.name || "Unknown Country"}
          </div>

          <div style={{ opacity: 0.7, marginTop: 4 }}>
            Code: {selected.code}
          </div>

          <div style={{ opacity: 0.7 }}>
            Region: {selected.region || "N/A"}
          </div>

          <div style={{ marginTop: 10, fontSize: "13px", lineHeight: 1.4 }}>
            {selected.info || "No data available for this country."}
          </div>
        </div>
      )}
    </div>
  );
}