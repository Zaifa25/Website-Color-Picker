// Header.jsx — Premium header with glassmorphism, badge, and live color indicator

import React from "react";

function Header({ activeColor }) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="icon-wrapper">
          <i className="bi bi-eyedropper header-icon" />
        </div>
        <div className="title-group">
          <div className="header-title-row">
            <h1 className="header-title">Color Studio</h1>
            <span className="pro-badge">v1.2</span>
          </div>
          <p className="header-subtitle">Pick, analyze & export colors instantly</p>
        </div>
      </div>
      <div className="header-status">
        <span
          className="live-indicator"
          style={{
            backgroundColor: activeColor || "#4f8ef7",
            boxShadow: `0 0 10px ${activeColor || "#4f8ef7"}88`
          }}
          title={activeColor ? `Active: ${activeColor}` : "Ready to pick"}
        />
      </div>
    </header>
  );
}

export default Header;
