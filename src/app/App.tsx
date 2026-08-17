import React from "react";
import { Toaster } from "sonner";
import { AppProvider, useApp } from "./context/AppContext";
import { DesktopLayout } from "./components/desktop/DesktopLayout";
import { MobileFrame } from "./components/mobile/MobileFrame";

function AppContent() {
  const { effectiveView } = useApp();

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* Breakpoint driven: Desktop Web vs Mobile App */}
      {effectiveView === "mobile" ? <MobileFrame /> : <DesktopLayout />}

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
