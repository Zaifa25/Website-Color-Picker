// Footer.jsx — Sleek footer with shortcut tips, version tag, and dynamic indicator

import React from "react";

function Footer({ activeColor }) {
  return (
    <footer className="app-footer">
      <div className="footer-left">
        <span className="footer-brand">Color Studio</span>
        <span className="footer-version">v1.2</span>
      </div>
      <div className="footer-right">
        <span className="shortcut-hint">
          <kbd className="kbd-badge">Esc</kbd> Cancel
        </span>
      </div>
    </footer>
  );
}

export default Footer;
