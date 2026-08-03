// GradientGenerator.jsx — Interactive CSS Gradient builder with live preview & 1-click CSS export

import React, { useState, useEffect } from "react";
import { hexToHsl, hexToRgbValues } from "./ColorPreview.jsx";

function getComplementaryHex(hex) {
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
  const compH = ((Math.round(h * 360) + 180) % 360) / 360;
  const a = s * Math.min(l, 1 - l);
  const f = n => {
    const k = (n + compH * 12) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

function GradientGenerator({ color, onCopy }) {
  const [secondaryColor, setSecondaryColor] = useState("#6366F1");
  const [angle, setAngle] = useState(135);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (color) {
      setSecondaryColor(getComplementaryHex(color));
    }
  }, [color]);

  if (!color) return null;

  const gradientCSS = `linear-gradient(${angle}deg, ${color.toUpperCase()} 0%, ${secondaryColor.toUpperCase()} 100%)`;

  const handleCopyCSS = () => {
    const fullCss = `background: ${gradientCSS};`;
    navigator.clipboard.writeText(fullCss).then(() => {
      setCopied(true);
      if (onCopy) onCopy(fullCss);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className="gradient-card">
      <div className="gradient-header">
        <h3 className="gradient-title">
          <i className="bi bi-magic me-1" /> Gradient Builder
        </h3>
        <span className="gradient-angle-badge">{angle}°</span>
      </div>

      <div
        className="gradient-preview-banner"
        style={{ background: gradientCSS }}
      />

      <div className="gradient-controls">
        <div className="gradient-slider-row">
          <label className="slider-label">Angle</label>
          <input
            type="range"
            min="0"
            max="360"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="angle-slider"
          />
        </div>

        <div className="gradient-colors-row">
          <div className="gradient-color-pill">
            <span className="pill-dot" style={{ backgroundColor: color }} />
            <span className="pill-hex">{color.toUpperCase()}</span>
          </div>
          <i className="bi bi-arrow-right text-muted" />
          <div className="gradient-color-pill">
            <span className="pill-dot" style={{ backgroundColor: secondaryColor }} />
            <span className="pill-hex">{secondaryColor.toUpperCase()}</span>
          </div>
        </div>

        <button
          className={`gradient-copy-btn ${copied ? "copied" : ""}`}
          onClick={handleCopyCSS}
        >
          <i className={`bi ${copied ? "bi-check2" : "bi-code-slash"}`} />
          {copied ? "CSS Code Copied!" : "Copy Gradient CSS"}
        </button>
      </div>
    </div>
  );
}

export default GradientGenerator;
