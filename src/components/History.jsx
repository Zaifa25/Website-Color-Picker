// History.jsx — Shows the last 10 picked colors as clickable swatches
// Clicking a swatch loads that color back into the main display

import React from "react";

function History({ history, onSelect, onClear }) {
  // Don't render the history section at all if there are no saved colors
  if (!history || history.length === 0) {
    return null;
  }

  return (
    <div className="history-section">
      {/* Thin line separator above history */}
      <div className="section-divider" />

      {/* Section header: title + clear button */}
      <div className="history-header">
        <h2 className="history-title">
          <i className="bi bi-clock-history" style={{ marginRight: 5 }} />
          Recent Colors ({history.length})
        </h2>

        {/* Clear all button — calls the onClear function from App.jsx */}
        <button className="clear-btn" onClick={onClear} title="Clear all history">
          <i className="bi bi-trash3" /> Clear
        </button>
      </div>

      {/* Grid of color swatches — one per saved color */}
      <div className="history-grid">
        {history.map((hexColor, index) => (
          <button
            key={index}
            className="history-swatch"
            style={{ backgroundColor: hexColor }}
            onClick={() => onSelect(hexColor)}   // Load this color when clicked
            data-hex={hexColor.toUpperCase()}    // Used in the CSS tooltip
            title={hexColor.toUpperCase()}
            aria-label={`Select color ${hexColor}`}
          />
        ))}
      </div>
    </div>
  );
}

export default History;
