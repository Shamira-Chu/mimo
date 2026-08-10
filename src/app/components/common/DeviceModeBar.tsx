import React from "react";
import { Monitor, Smartphone, Sparkles } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function DeviceModeBar() {
  const { viewMode, setViewMode, effectiveView } = useApp();

  return (
    <div
      style={{
        position: "fixed",
        bottom: 20,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        background: "rgba(28, 28, 28, 0.94)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderRadius: 30,
        padding: "6px 8px",
        boxShadow: "0 16px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.15)",
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          paddingLeft: 12,
          paddingRight: 10,
          borderRight: "1px solid rgba(255,255,255,0.14)",
          marginRight: 2,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#2DC653",
            boxShadow: "0 0 8px #2DC653",
          }}
        />
        <span
          style={{
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#E91E8C",
            fontFamily: "'Bricolage Grotesque', sans-serif",
          }}
        >
          MIMO
        </span>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>
          Modo:
        </span>
      </div>

      {/* Desktop Option */}
      <button
        onClick={() => setViewMode("desktop")}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "7px 14px",
          borderRadius: 20,
          background: viewMode === "desktop" ? "#E91E8C" : "transparent",
          color: viewMode === "desktop" ? "white" : "rgba(255,255,255,0.75)",
          border: "none",
          cursor: "pointer",
          fontSize: 12,
          fontWeight: 600,
          transition: "all 0.2s ease",
        }}
      >
        <Monitor size={13} strokeWidth={2.2} />
        <span>Desktop Web</span>
      </button>

      {/* Mobile Option */}
      <button
        onClick={() => setViewMode("mobile")}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "7px 14px",
          borderRadius: 20,
          background: viewMode === "mobile" ? "#E91E8C" : "transparent",
          color: viewMode === "mobile" ? "white" : "rgba(255,255,255,0.75)",
          border: "none",
          cursor: "pointer",
          fontSize: 12,
          fontWeight: 600,
          transition: "all 0.2s ease",
        }}
      >
        <Smartphone size={13} strokeWidth={2.2} />
        <span>Mobile App</span>
      </button>

      {/* Auto Option */}
      <button
        onClick={() => setViewMode("auto")}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "7px 14px",
          borderRadius: 20,
          background: viewMode === "auto" ? "rgba(255,255,255,0.15)" : "transparent",
          color: viewMode === "auto" ? "white" : "rgba(255,255,255,0.75)",
          border: "none",
          cursor: "pointer",
          fontSize: 12,
          fontWeight: 600,
          transition: "all 0.2s ease",
        }}
      >
        <Sparkles size={12} color="#FFB800" />
        <span>Auto ({effectiveView === "desktop" ? "Desktop" : "Mobile"})</span>
      </button>
    </div>
  );
}
