"use client";

import WorldMap from "react-svg-worldmap";

export default function Map() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#0b1220",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <div style={{ width: "90%" }}>
        <WorldMap
          size="responsive"
          color="#475569"
          data={[]}
        />
      </div>
    </div>
  );
}