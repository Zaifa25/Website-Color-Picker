// ColorPreview.jsx — Displays the currently selected color
// Shows a color swatch, HEX value, and RGB value with copy buttons

import React, { useState } from "react";

// Helper: converts a HEX color string to an RGB string
// Example: "#0D6EFD" → "rgb(13, 110, 253)"
function hexToRgb(hex) {
  // Remove the # symbol
  const clean = hex.replace("#", "");

  // Parse each pair of hex digits as a number (base 16)
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);

  return `rgb(${r}, ${g}, ${b})`;
}

function ColorPreview({ color }) {
  // Track which button was just clicked so we can show "Copied!"
  // null = nothing copied, "hex" = hex copied, "rgb" = rgb copied
  const [copiedField, setCopiedField] = useState(null);

  // Copies text to the clipboard and shows feedback for 1.5 seconds
  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(field);
      // Reset the "Copied!" label after 1.5 seconds
      setTimeout(() => setCopiedField(null), 1500);
    });
  };

  // If no color has been selected yet, show a friendly empty state
  if (!color) {
    return (
      <div className="color-preview-card">
        <div
          className="color-swatch"
          style={{ background: "linear-gradient(135deg, #1e2130, #2a2d3e)" }}
        />
        <div className="color-info">
          <div className="empty-state">
            <i
              className="bi bi-eyedropper"
              style={{ fontSize: "1.5rem", display: "block", marginBottom: 6 }}
            />
            Click "Pick Color" to get started
          </div>
        </div>
      </div>
    );
  }

  // Convert the hex value to RGB for display
  const rgbValue = hexToRgb(color);

  return (
    <div className="color-preview-card">
      {/* Big color swatch showing the selected color */}
      <div className="color-swatch" style={{ backgroundColor: color }} />

      <div className="color-info">
        {/* ── HEX Row ── */}
        <div className="color-row">
          <span className="color-label">HEX</span>
          <span className="color-value">{color.toUpperCase()}</span>
          <button
            className={`copy-btn ${copiedField === "hex" ? "copied" : ""}`}
            onClick={() => handleCopy(color.toUpperCase(), "hex")}
            title="Copy HEX value"
          >
            {copiedField === "hex" ? (
              <>
                <i className="bi bi-check2" /> Copied!
              </>
            ) : (
              <>
                <i className="bi bi-clipboard" /> Copy
              </>
            )}
          </button>
        </div>

        {/* ── RGB Row ── */}
        <div className="color-row">
          <span className="color-label">RGB</span>
          <span className="color-value">{rgbValue}</span>
          <button
            className={`copy-btn ${copiedField === "rgb" ? "copied" : ""}`}
            onClick={() => handleCopy(rgbValue, "rgb")}
            title="Copy RGB value"
          >
            {copiedField === "rgb" ? (
              <>
                <i className="bi bi-check2" /> Copied!
              </>
            ) : (
              <>
                <i className="bi bi-clipboard" /> Copy
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ColorPreview;
