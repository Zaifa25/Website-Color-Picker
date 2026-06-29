// main.jsx — The entry point for our React application
// This file mounts the App component into the HTML page

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Find the <div id="root"> in index.html and render our App inside it
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
