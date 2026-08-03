// PresetPalettes.jsx — Curated popular design system palettes (Tailwind, Material, Cyberpunk, Pastel)

import React, { useState } from "react";

const PALETTE_COLLECTIONS = {
  tailwind: {
    name: "Tailwind UI",
    colors: ["#3B82F6", "#10B981", "#6366F1", "#EC4899", "#F59E0B", "#8B5CF6", "#06B6D4", "#EF4444"]
  },
  material: {
    name: "Material 3",
    colors: ["#6750A4", "#625B71", "#7D5260", "#B3261E", "#006A60", "#1B6C31", "#D0BCFF", "#CCC2DC"]
  },
  cyberpunk: {
    name: "Cyberpunk",
    colors: ["#00F0FF", "#FF007F", "#FFE600", "#7B2CBF", "#00FF66", "#FF5500", "#9D00FF", "#00E5FF"]
  },
  pastel: {
    name: "Pastel Dreams",
    colors: ["#FFB7B2", "#FFDAC1", "#E2F0CB", "#B5EAD7", "#C7CEEA", "#F3C4FB", "#FFC6FF", "#BDB2FF"]
  }
};

function PresetPalettes({ onSelectColor }) {
  const [activeCategory, setActiveCategory] = useState("tailwind");

  const currentCollection = PALETTE_COLLECTIONS[activeCategory];

  return (
    <div className="presets-card">
      <div className="presets-header">
        <h3 className="presets-title">
          <i className="bi bi-grid-fill me-1" /> Preset Palettes
        </h3>
        <div className="presets-tabs">
          {Object.keys(PALETTE_COLLECTIONS).map((catKey) => (
            <button
              key={catKey}
              className={`preset-tab-btn ${activeCategory === catKey ? "active" : ""}`}
              onClick={() => setActiveCategory(catKey)}
            >
              {catKey}
            </button>
          ))}
        </div>
      </div>

      <div className="presets-grid">
        {currentCollection.colors.map((hex, idx) => (
          <button
            key={idx}
            className="preset-swatch"
            style={{ backgroundColor: hex }}
            onClick={() => onSelectColor(hex)}
            title={`Select ${hex} (${currentCollection.name})`}
            data-hex={hex}
          />
        ))}
      </div>
    </div>
  );
}

export default PresetPalettes;
