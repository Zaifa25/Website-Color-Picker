// App.jsx — The main component that holds all the state and logic
// Think of this as the "brain" of the extension

import React, { useState, useEffect } from "react";
import "./App.css";

// Import our smaller components
import Header from "./components/Header.jsx";
import ColorPreview from "./components/ColorPreview.jsx";
import ColorHarmonies from "./components/ColorHarmonies.jsx";
import ContrastChecker from "./components/ContrastChecker.jsx";
import PresetPalettes from "./components/PresetPalettes.jsx";
import GradientGenerator from "./components/GradientGenerator.jsx";
import Toast from "./components/Toast.jsx";
import History from "./components/History.jsx";
import Footer from "./components/Footer.jsx";

// Maximum number of colors to keep in history
const MAX_HISTORY = 10;

function App() {
  // ─── State ───────────────────────────────────────────────────────────────
  const [currentColor, setCurrentColor] = useState(null);
  const [history, setHistory] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isPicking, setIsPicking] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2200);
  };

  // ─── Load history & favorites from Chrome storage on startup ──────────────
  useEffect(() => {
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.local.get(["colorHistory", "colorFavorites"], (result) => {
        if (result.colorHistory) {
          setHistory(result.colorHistory);
        }
        if (result.colorFavorites) {
          setFavorites(result.colorFavorites);
        }
      });
    }
  }, []);

  const handleToggleFavorite = (hexColor) => {
    const upper = hexColor.toUpperCase();
    setFavorites((prev) => {
      const updated = prev.includes(upper)
        ? prev.filter((c) => c !== upper)
        : [...prev, upper];
      if (typeof chrome !== "undefined" && chrome.storage) {
        chrome.storage.local.set({ colorFavorites: updated });
      }
      return updated;
    });
  };

  // ─── Save history to Chrome storage whenever it changes ───────────────
  useEffect(() => {
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.local.set({ colorHistory: history });
    }
  }, [history]); // Runs every time the `history` array changes

  // ─── Pick Color Handler ───────────────────────────────────────────────
  const handlePickColor = async () => {
    // Check if the browser supports the EyeDropper API
    // (Chrome 95+, Edge 95+ — Firefox doesn't support it yet)
    if (!window.EyeDropper) {
      setErrorMsg("EyeDropper API is not supported in this browser.");
      return;
    }

    setIsPicking(true);
    setErrorMsg("");

    try {
      // Create a new EyeDropper instance
      const eyeDropper = new window.EyeDropper();

      // Open the color picker — this returns a Promise that resolves
      // when the user clicks a color, or rejects if they press Escape
      const result = await eyeDropper.open();

      // result.sRGBHex is the picked color in "#RRGGBB" format
      const pickedColor = result.sRGBHex;

      // Update the displayed color
      setCurrentColor(pickedColor);

      // Add to history (avoid duplicate at top, keep max 10 items)
      setHistory((prevHistory) => {
        // Remove this color if it already exists in history
        const filtered = prevHistory.filter(
          (c) => c.toLowerCase() !== pickedColor.toLowerCase()
        );
        // Add newest color at the front, slice to max length
        return [pickedColor, ...filtered].slice(0, MAX_HISTORY);
      });
    } catch (err) {
      // User pressed Escape — this is normal, not a real error
      if (err.name !== "AbortError") {
        setErrorMsg("Something went wrong. Please try again.");
        console.error("EyeDropper error:", err);
      }
    } finally {
      // Re-enable the button whether we succeeded or failed
      setIsPicking(false);
    }
  };

  // ─── Load a color from history ────────────────────────────────────────
  // Called when the user clicks a swatch in the History section
  const handleSelectFromHistory = (hexColor) => {
    setCurrentColor(hexColor);
  };

  // ─── Clear all history ────────────────────────────────────────────────
  const handleClearHistory = () => {
    setHistory([]);
    // Also clear from Chrome storage
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.local.remove("colorHistory");
    }
  };

  // ─── Render ───────────────────────────────────────────────────────────
  return (
    <div className="app-wrapper">
      {/* Top bar with extension name */}
      <Header activeColor={currentColor} />

      {/* Main content area */}
      <main className="app-main">
        {/* ── Pick Color Button ── */}
        <button
          className={`pick-btn ${isPicking ? "picking" : ""}`}
          onClick={handlePickColor}
          disabled={isPicking}
        >
          <i className={`bi ${isPicking ? "bi-arrow-repeat spin-icon" : "bi-eyedropper pulse-icon"}`} />
          <span>{isPicking ? "Sampling Screen Color…" : "Pick Color"}</span>
          <div className="btn-shimmer" />
        </button>

        {/* Show an error message if something went wrong */}
        {errorMsg && (
          <div
            className="alert alert-danger mt-2 py-1 px-2"
            style={{ fontSize: "0.8rem", borderRadius: 8 }}
          >
            <i className="bi bi-exclamation-triangle me-1" />
            {errorMsg}
          </div>
        )}

        {/* ── Navigation Tabs ── */}
        <div className="nav-tabs-bar">
          <button
            className={`nav-tab-item ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            <i className="bi bi-grid-fill me-1" /> All
          </button>
          <button
            className={`nav-tab-item ${activeTab === "formats" ? "active" : ""}`}
            onClick={() => setActiveTab("formats")}
          >
            <i className="bi bi-sliders me-1" /> Formats
          </button>
          <button
            className={`nav-tab-item ${activeTab === "harmonies" ? "active" : ""}`}
            onClick={() => setActiveTab("harmonies")}
          >
            <i className="bi bi-palette me-1" /> Harmonies
          </button>
          <button
            className={`nav-tab-item ${activeTab === "presets" ? "active" : ""}`}
            onClick={() => setActiveTab("presets")}
          >
            <i className="bi bi-[#6366f1] bi-collection me-1" /> Presets
          </button>
        </div>

        {/* ── Color Preview: swatch + HEX + RGB ── */}
        {(activeTab === "all" || activeTab === "formats") && (
          <ColorPreview color={currentColor} onCopy={(val) => triggerToast(`Copied: ${val}`)} />
        )}

        {/* ── Color Harmonies Generator ── */}
        {(activeTab === "all" || activeTab === "harmonies") && (
          <ColorHarmonies color={currentColor} onSelectColor={handleSelectFromHistory} />
        )}

        {/* ── WCAG Accessibility Contrast Checker ── */}
        {(activeTab === "all" || activeTab === "formats") && (
          <ContrastChecker color={currentColor} />
        )}

        {/* ── Preset Color Palettes ── */}
        {(activeTab === "all" || activeTab === "presets") && (
          <PresetPalettes onSelectColor={handleSelectFromHistory} />
        )}

        {/* ── CSS Gradient Generator ── */}
        {(activeTab === "all" || activeTab === "harmonies") && (
          <GradientGenerator color={currentColor} onCopy={() => triggerToast("Copied CSS Gradient!")} />
        )}

        {/* ── Color History ── */}
        <History
          history={history}
          favorites={favorites}
          onSelect={handleSelectFromHistory}
          onClear={handleClearHistory}
          onToggleFavorite={handleToggleFavorite}
          onCopyAll={() => triggerToast("Copied all history colors!")}
        />
      </main>

      {/* Floating Toast Alert */}
      <Toast message={toastMsg} visible={toastVisible} />

      {/* Bottom bar */}
      <Footer activeColor={currentColor} />
    </div>
  );
}

export default App;
