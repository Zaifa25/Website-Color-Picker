// ContrastChecker.jsx — Computes WCAG 2.1 Contrast Ratio against Dark & Light text

import React from "react";
import { hexToRgbValues } from "./ColorPreview.jsx";

function getLuminance({ r, g, b }) {
  const a = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function getContrastRatio(hex1, hex2) {
  const rgb1 = hexToRgbValues(hex1);
  const rgb2 = hexToRgbValues(hex2);
  const l1 = getLuminance(rgb1);
  const l2 = getLuminance(rgb2);
  const max = Math.max(l1, l2);
  const min = Math.min(l1, l2);
  return (max + 0.05) / (min + 0.05);
}

function getWCAGBadge(ratio) {
  if (ratio >= 7.0) return { label: "AAA Pass", class: "wcag-pass-aaa" };
  if (ratio >= 4.5) return { label: "AA Pass", class: "wcag-pass-aa" };
  if (ratio >= 3.0) return { label: "Large Text Only", class: "wcag-warn" };
  return { label: "Fail", class: "wcag-fail" };
}

function ContrastChecker({ color }) {
  if (!color) return null;

  const ratioOnDark = getContrastRatio(color, "#0b0d14");
  const ratioOnWhite = getContrastRatio(color, "#ffffff");

  const darkBadge = getWCAGBadge(ratioOnDark);
  const whiteBadge = getWCAGBadge(ratioOnWhite);

  return (
    <div className="contrast-card">
      <div className="contrast-header">
        <h3 className="contrast-title">
          <i className="bi bi-shield-check me-1" /> WCAG Accessibility
        </h3>
      </div>

      <div className="contrast-grid">
        {/* On Dark Box */}
        <div className="contrast-box dark-bg">
          <div className="contrast-sample" style={{ color: color, backgroundColor: "#0b0d14" }}>
            Sample Text
          </div>
          <div className="contrast-info">
            <span className="contrast-ratio">{ratioOnDark.toFixed(2)}:1</span>
            <span className={`wcag-badge ${darkBadge.class}`}>{darkBadge.label}</span>
          </div>
        </div>

        {/* On Light Box */}
        <div className="contrast-box light-bg">
          <div className="contrast-sample" style={{ color: color, backgroundColor: "#ffffff" }}>
            Sample Text
          </div>
          <div className="contrast-info">
            <span className="contrast-ratio">{ratioOnWhite.toFixed(2)}:1</span>
            <span className={`wcag-badge ${whiteBadge.class}`}>{whiteBadge.label}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContrastChecker;
