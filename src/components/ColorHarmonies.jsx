// ColorHarmonies.jsx — Generates Complementary, Analogous, Triadic & Monochromatic color harmonies

import React, { useState } from "react";
import { hexToRgbValues } from "./ColorPreview.jsx";

function hexToHslValues(hex) {
  let { r, g, b } = hexToRgbValues(hex);
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: break;
    }
    h /= 6;
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToHex(h, s, l) {
  h = (h % 360 + 360) % 360;
  s = Math.max(0, Math.min(100, s)) / 100;
  l = Math.max(0, Math.min(100, l)) / 100;
  const a = s * Math.min(l, 1 - l);
  const f = n => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

function ColorHarmonies({ color, onSelectColor }) {
  const [activeTab, setActiveTab] = useState("complementary");

  if (!color) return null;

  const { h, s, l } = hexToHslValues(color);

  const harmonies = {
    complementary: [
      { name: "Base", hex: color.toUpperCase() },
      { name: "Complement", hex: hslToHex(h + 180, s, l) }
    ],
    analogous: [
      { name: "-30°", hex: hslToHex(h - 30, s, l) },
      { name: "Base", hex: color.toUpperCase() },
      { name: "+30°", hex: hslToHex(h + 30, s, l) }
    ],
    triadic: [
      { name: "Base", hex: color.toUpperCase() },
      { name: "+120°", hex: hslToHex(h + 120, s, l) },
      { name: "+240°", hex: hslToHex(h + 240, s, l) }
    ],
    monochromatic: [
      { name: "Darker", hex: hslToHex(h, s, Math.max(10, l - 25)) },
      { name: "Shade", hex: hslToHex(h, s, Math.max(15, l - 12)) },
      { name: "Base", hex: color.toUpperCase() },
      { name: "Tint", hex: hslToHex(h, s, Math.min(85, l + 12)) },
      { name: "Lighter", hex: hslToHex(h, s, Math.min(92, l + 25)) }
    ]
  };

  const currentList = harmonies[activeTab] || [];

  return (
    <div className="harmonies-card">
      <div className="harmonies-header">
        <h3 className="harmonies-title">
          <i className="bi bi-palette me-1" /> Harmonies
        </h3>
        <div className="harmonies-tabs">
          {["complementary", "analogous", "triadic", "monochromatic"].map(type => (
            <button
              key={type}
              className={`harmony-tab-btn ${activeTab === type ? "active" : ""}`}
              onClick={() => setActiveTab(type)}
            >
              {type.substring(0, 4)}
            </button>
          ))}
        </div>
      </div>

      <div className="harmonies-grid">
        {currentList.map((item, idx) => (
          <div
            key={idx}
            className="harmony-swatch-card"
            onClick={() => onSelectColor(item.hex)}
            title={`Select ${item.hex}`}
          >
            <div
              className="harmony-swatch-box"
              style={{ backgroundColor: item.hex }}
            />
            <span className="harmony-label">{item.name}</span>
            <span className="harmony-hex">{item.hex}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ColorHarmonies;
