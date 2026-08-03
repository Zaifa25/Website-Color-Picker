// Toast.jsx — Floating glassmorphic toast notification component

import React from "react";

function Toast({ message, visible }) {
  if (!visible || !message) return null;

  return (
    <div className="toast-container">
      <div className="toast-content">
        <i className="bi bi-check-circle-fill toast-icon" />
        <span className="toast-text">{message}</span>
      </div>
    </div>
  );
}

export default Toast;
