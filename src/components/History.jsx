// History.jsx — Interactive color history grid with favorite toggles & bulk export

import React, { useState } from "react";

function History({ history, favorites = [], onSelect, onClear, onToggleFavorite, onCopyAll }) {
  const [copiedAll, setCopiedAll] = useState(false);

  if (!history || history.length === 0) {
    return null;
  }

  const handleCopyAll = () => {
    const text = history.join(", ");
    navigator.clipboard.writeText(text).then(() => {
      setCopiedAll(true);
      if (onCopyAll) onCopyAll(text);
      setTimeout(() => setCopiedAll(false), 1500);
    });
  };

  return (
    <div className="history-section">
      <div className="history-header">
        <h2 className="history-title">
          <i className="bi bi-clock-history me-1" />
          History ({history.length})
        </h2>

        <div className="history-actions">
          <button
            className={`history-action-btn ${copiedAll ? "success" : ""}`}
            onClick={handleCopyAll}
            title="Copy all HEX codes to clipboard"
          >
            <i className={`bi ${copiedAll ? "bi-check2" : "bi-files"}`} />
            {copiedAll ? "Copied All" : "Copy All"}
          </button>
          <button
            className="history-action-btn danger"
            onClick={onClear}
            title="Clear history"
          >
            <i className="bi bi-trash3" /> Clear
          </button>
        </div>
      </div>

      <div className="history-grid">
        {history.map((hexColor, index) => {
          const isFav = favorites.includes(hexColor.toUpperCase());
          return (
            <div
              key={index}
              className={`history-swatch-wrapper ${isFav ? "is-favorite" : ""}`}
            >
              <button
                className="history-swatch"
                style={{ backgroundColor: hexColor }}
                onClick={() => onSelect(hexColor)}
                data-hex={hexColor.toUpperCase()}
                title={`Select ${hexColor.toUpperCase()}`}
                aria-label={`Select color ${hexColor}`}
              />
              {onToggleFavorite && (
                <button
                  className="fav-toggle-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(hexColor.toUpperCase());
                  }}
                  title={isFav ? "Remove from favorites" : "Favorite this color"}
                >
                  <i className={`bi ${isFav ? "bi-star-fill" : "bi-star"}`} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default History;
