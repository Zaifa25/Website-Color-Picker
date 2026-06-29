// Footer.jsx — A simple footer at the bottom of the popup

import React from "react";

function Footer() {
  return (
    <footer className="app-footer">
      <span>Website Color Picker &nbsp;·&nbsp; </span>
      <span style={{ color: "#4f8ef7" }}>
        <i className="bi bi-eyedropper" /> v1.0
      </span>
    </footer>
  );
}

export default Footer;
