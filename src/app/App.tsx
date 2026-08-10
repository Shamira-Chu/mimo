import React from "react";
import { Toaster } from "sonner";
import { AppProvider, useApp } from "./context/AppContext";
import { DesktopLayout } from "./components/desktop/DesktopLayout";
import { MobileFrame } from "./components/mobile/MobileFrame";
import { DeviceModeBar } from "./components/common/DeviceModeBar";

function AppContent() {
  const { effectiveView } = useApp();

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* Breakpoint / ViewMode driven: Desktop Web vs Mobile App */}
      {effectiveView === "mobile" ? <MobileFrame /> : <DesktopLayout />}

      {/* Floating Mode Switcher (Desktop / Mobile / Auto) */}
      <DeviceModeBar />

      {/* Global Notifications */}
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: "'Outfit', sans-serif",
            fontSize: 14,
            fontWeight: 600,
            borderRadius: 18,
            background: "#1C1C1C",
            color: "white",
            border: "1px solid rgba(255,255,255,0.12)",
            maxWidth: 380,
            boxShadow: "0 16px 40px rgba(0,0,0,0.3)",
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
