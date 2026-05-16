"use client";

import { useState } from "react";
import WorldMap from "react-svg-worldmap";

const countryInfo: any = {
  US: {
    short: "USA",
    capital: "Washington, D.C.",
    population: "345 Million (2026)",
    continent: "North America",
    language: "English",
    river: "Mississippi River",
    fact:
      "The USA has one of the world's biggest economies and famous national parks.",
    visit:
      "Visit for New York, Hollywood, technology, sports, and entertainment."
  },

  CN: {
    short: "China",
    capital: "Beijing",
    population: "1.41 Billion (2026)",
    continent: "Asia",
    language: "Chinese",
    river: "Yangtze River",
    fact:
      "China has the world's largest population and the Great Wall.",
    visit:
      "Known for huge cities, technology, ancient history, and amazing food."
  },

  IN: {
    short: "India",
    capital: "New Delhi",
    population: "1.45 Billion (2026)",
    continent: "Asia",
    language: "Hindi / English",
    river: "Ganges River",
    fact:
      "India is one of the fastest growing countries in the world.",
    visit:
      "Famous for culture, food, Bollywood, temples, and history."
  },

  JP: {
    short: "Japan",
    capital: "Tokyo",
    population: "124 Million (2026)",
    continent: "Asia",
    language: "Japanese",
    river: "Shinano River",
    fact:
      "Japan mixes futuristic technology with ancient traditions.",
    visit:
      "Amazing technology, anime culture, temples, food, gaming, and futuristic cities."
  },

  BR: {
    short: "Brazil",
    capital: "Brasília",
    population: "218 Million (2026)",
    continent: "South America",
    language: "Portuguese",
    river: "Amazon River",
    fact:
      "The Amazon River is the largest river system in the world.",
    visit:
      "Known for football, beaches, rainforests, music, and Rio Carnival."
  },

  RU: {
    short: "Russia",
    capital: "Moscow",
    population: "143 Million (2026)",
    continent: "Europe / Asia",
    language: "Russian",
    river: "Volga River",
    fact:
      "Russia is the largest country on Earth by land area.",
    visit:
      "Massive landscapes, cold regions, famous history, and unique architecture."
  },

  CA: {
    short: "Canada",
    capital: "Ottawa",
    population: "42 Million (2026)",
    continent: "North America",
    language: "English / French",
    river: "Mackenzie River",
    fact:
      "Canada has more lakes than any country in the world.",
    visit:
      "Beautiful nature, mountains, snow, wildlife, and modern cities."
  },

  AU: {
    short: "Australia",
    capital: "Canberra",
    population: "28 Million (2026)",
    continent: "Oceania",
    language: "English",
    river: "Murray River",
    fact:
      "Australia is both a country and a continent.",
    visit:
      "Famous for beaches, wildlife, Sydney Opera House, and deserts."
  },

  EG: {
    short: "Egypt",
    capital: "Cairo",
    population: "118 Million (2026)",
    continent: "Africa",
    language: "Arabic",
    river: "Nile River",
    fact:
      "The Nile is the longest river in the world.",
    visit:
      "Known for pyramids, ancient history, deserts, and the Nile."
  },

  ZA: {
    short: "South Africa",
    capital: "Pretoria",
    population: "64 Million (2026)",
    continent: "Africa",
    language: "Zulu / English",
    river: "Orange River",
    fact:
      "South Africa has 3 capital cities.",
    visit:
      "Wildlife safaris, mountains, beaches, and diverse cultures."
  },

  FR: {
    short: "France",
    capital: "Paris",
    population: "68 Million (2026)",
    continent: "Europe",
    language: "French",
    river: "Seine River",
    fact:
      "France is one of the world's top tourist destinations.",
    visit:
      "Famous for fashion, art, luxury, food, museums, and the Eiffel Tower."
  },

  IT: {
    short: "Italy",
    capital: "Rome",
    population: "58 Million (2026)",
    continent: "Europe",
    language: "Italian",
    river: "Po River",
    fact:
      "Rome was once the center of the Roman Empire.",
    visit:
      "Ancient history, pizza, beaches, architecture, and beautiful cities."
  },

  GE: {
    short: "Georgia",
    capital: "Tbilisi",
    population: "3.7 Million (2026)",
    continent: "Europe / Asia",
    language: "Georgian",
    river: "Mtkvari River",
    fact:
      "Georgia is one of the oldest wine-producing countries.",
    visit:
      "Beautiful mountains, rich history, amazing food, old churches, and friendly people."
  }
};

export default function Map() {
  const [selected, setSelected] = useState<any>(null);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#000000",
        display: "flex",
        overflow: "hidden",
        fontFamily: "Arial"
      }}
    >
      {/* 🌍 LEFT SIDE */}
      <div
        style={{
          width: "50%",
          height: "100%",
          background: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRight: "2px solid #ffffff"
        }}
      >
        <div
          style={{
            width: "165%",
            transform: "translateX(8%)"
          }}
        >
          <WorldMap
            size="responsive"
            color="#000000"
            data={[]}
            onClickFunction={(country) =>
              setSelected({
                ...country,
                info: countryInfo[country.countryCode]
              })
            }
          />
        </div>
      </div>

      {/* 📦 RIGHT SIDE */}
      <div
        style={{
          width: "50%",
          height: "100%",
          background: "#ffffff",
          color: "black",
          padding: "60px",
          overflowY: "auto"
        }}
      >
        {selected ? (
          <>
            {/* SMALL NAME */}
            <div
              style={{
                color: "#555",
                fontSize: "18px",
                marginBottom: "10px",
                letterSpacing: "2px",
                textTransform: "uppercase"
              }}
            >
              {selected.info?.short || selected.countryCode}
            </div>

            {/* BIG NAME */}
            <div
              style={{
                fontSize: "58px",
                fontWeight: 800,
                marginBottom: "35px",
                lineHeight: 1
              }}
            >
              {selected.countryName}
            </div>

            {/* INFO */}
            <div
              style={{
                fontSize: "22px",
                lineHeight: 1.9
              }}
            >
              <div>
                <strong>Capital:</strong>{" "}
                {selected.info?.capital || "Unknown"}
              </div>

              <div>
                <strong>Population:</strong>{" "}
                {selected.info?.population || "Unknown"}
              </div>

              <div>
                <strong>Continent:</strong>{" "}
                {selected.info?.continent || "Unknown"}
              </div>

              <div>
                <strong>Language:</strong>{" "}
                {selected.info?.language || "Unknown"}
              </div>

              <div>
                <strong>Main River:</strong>{" "}
                {selected.info?.river || "Unknown"}
              </div>

              <div>
                <strong>Interesting Fact:</strong>{" "}
                {selected.info?.fact || "No fact available"}
              </div>

              <div
                style={{
                  marginTop: "35px",
                  fontSize: "28px",
                  fontWeight: 700
                }}
              >
                Why should you visit?
              </div>

              <div
                style={{
                  marginTop: "14px",
                  lineHeight: 1.7,
                  maxWidth: "700px"
                }}
              >
                {selected.info?.visit ||
                  "No travel information available."}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* HOME SCREEN */}
            <div
              style={{
                fontSize: "72px",
                fontWeight: 900,
                color: "black",
                lineHeight: 1
              }}
            >
              World Explorer
            
            </div >
            <div     style={{
                fontSize: "16px",
                fontWeight: 900,
                color: "black",
                lineHeight: 1
              }}>
                By Sandro B. 

            </div>

            <div
              style={{
                marginTop: "25px",
                color: "#333",
                fontSize: "28px"
              }}
            >
              Click any country on the map 🌍
            </div>

            {/* 🌎 WORLD STATS */}
            <div
              style={{
                marginTop: "60px",
                fontSize: "24px",
                lineHeight: 2
              }}
            >
              <div>
                <strong>World Population:</strong> 8.2 Billion+
              </div>

              <div>
                <strong>Total Countries:</strong> 195
              </div>

              <div>
                <strong>Continents:</strong> 7
              </div>

              <div>
                <strong>Languages Spoken:</strong> 7000+
              </div>

              <div>
                <strong>Estimated World Economy:</strong> $115 Trillion+
              </div>

              <div>
                <strong>Largest Ocean:</strong> Pacific Ocean
              </div>

              <div>
                <strong>Longest River:</strong> Nile River
              </div>

              <div>
                <strong>Largest Country:</strong> Russia
              </div>

              <div>
                <strong>Most Populated Country:</strong> India
              </div>

              <div>
                <strong>Largest Rainforest:</strong> Amazon Rainforest
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}