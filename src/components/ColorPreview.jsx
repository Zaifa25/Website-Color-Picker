// ColorPreview.jsx — Displays selected color with multi-format support (HEX, RGB, HSL, HSV, CMYK)

import React, { useState } from "react";

function hexToRgbValues(hex) {
  if (!hex) return { r: 0, g: 0, b: 0 };
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16) || 0;
  const g = parseInt(clean.substring(2, 4), 16) || 0;
  const b = parseInt(clean.substring(4, 6), 16) || 0;
  return { r, g, b };
}

function hexToRgb(hex) {
  const { r, g, b } = hexToRgbValues(hex);
  return `rgb(${r}, ${g}, ${b})`;
}

function hexToHsl(hex) {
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

  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

function hexToHsv(hex) {
  let { r, g, b } = hexToRgbValues(hex);
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, v = max;
  const d = max - min;
  s = max === 0 ? 0 : d / max;

  if (max !== min) {
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: break;
    }
    h /= 6;
  }

  return `hsv(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(v * 100)}%)`;
}

function hexToCmyk(hex) {
  let { r, g, b } = hexToRgbValues(hex);
  if (r === 0 && g === 0 && b === 0) {
    return `cmyk(0%, 0%, 0%, 100%)`;
  }
  let c = 1 - (r / 255);
  let m = 1 - (g / 255);
  let y = 1 - (b / 255);
  let k = Math.min(c, Math.min(m, y));

  c = Math.round(((c - k) / (1 - k)) * 100);
  m = Math.round(((m - k) / (1 - k)) * 100);
  y = Math.round(((y - k) / (1 - k)) * 100);
  k = Math.round(k * 100);

  return `cmyk(${c}%, ${m}%, ${y}%, ${k}%)`;
}

function ColorPreview({ color, onCopy }) {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, fieldKey) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(fieldKey);
      if (onCopy) onCopy(text);
      setTimeout(() => setCopiedField(null), 1500);
    });
  };

  if (!color) {
    return (
      <div className="color-preview-card empty">
        <div className="empty-swatch-glow">
          <i className="bi bi-eyedropper empty-icon" />
        </div>
        <p className="empty-title">No Color Picked</p>
        <p className="empty-desc">Click "Pick Color" above to sample any pixel from your browser screen.</p>
      </div>
    );
  }

  const formats = [
    { label: "HEX", value: color.toUpperCase(), key: "hex" },
    { label: "RGB", value: hexToRgb(color), key: "rgb" },
    { label: "HSL", value: hexToHsl(color), key: "hsl" },
    { label: "HSV", value: hexToHsv(color), key: "hsv" },
    { label: "CMYK", value: hexToCmyk(color), key: "cmyk" },
  ];

  return (
    <div className="color-preview-card">
      <div
        className="color-swatch-banner"
        style={{ backgroundColor: color }}
      >
        <span className="swatch-hex-pill">{color.toUpperCase()}</span>
      </div>

      <div className="color-info-grid">
        {formats.map((fmt) => (
          <div key={fmt.key} className="color-format-row">
            <span className="format-label">{fmt.label}</span>
            <span className="format-value">{fmt.value}</span>
            <button
              className={`format-copy-btn ${copiedField === fmt.key ? "copied" : ""}`}
              onClick={() => handleCopy(fmt.value, fmt.key)}
              title={`Copy ${fmt.label}`}
            >
              {copiedField === fmt.key ? (
                <>
                  <i className="bi bi-check2" /> Copied
                </>
              ) : (
                <>
                  <i className="bi bi-clipboard" /> Copy
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ColorPreview;
export { hexToRgb, hexToHsl, hexToHsv, hexToCmyk, hexToRgbValues };
