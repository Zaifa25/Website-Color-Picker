// Header.jsx — The top bar of the extension popup
// Shows the app name and a small description

import React from "react";

function Header() {
  return (
    <header className="app-header">
      {/* Eyedropper icon from Bootstrap Icons */}
      <i className="bi bi-eyedropper header-icon"></i>

      <div>
        <h1 className="header-title">Color Picker</h1>
        <p className="header-subtitle">Pick any color from this page</p>
      </div>
    </header>
  );
}

export default Header;
