import React from "react";
import { useApp } from "../../context/AppContext";
import { DesktopHeader } from "./DesktopHeader";
import { DesktopHero } from "./DesktopHero";
import { DesktopMenu } from "./DesktopMenu";
import { DesktopFlavorModal } from "./DesktopFlavorModal";
import { DesktopCartDrawer } from "./DesktopCartDrawer";
import { DesktopCheckout } from "./DesktopCheckout";
import { DesktopTracking } from "./DesktopTracking";
import { DesktopProfile } from "./DesktopProfile";
import { DesktopStory } from "./DesktopStory";
import { DesktopFooter } from "./DesktopFooter";
import { AddressModal } from "../common/AddressModal";

export function DesktopLayout() {
  const { activeScreen, searchQuery } = useApp();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--background)",
        color: "var(--foreground)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Desktop Header */}
      <DesktopHeader />

      {/* Main Content based on screen */}
      <main style={{ flex: 1 }}>
        {activeScreen === "home" && (
          <>
            {!searchQuery && <DesktopHero />}
            <DesktopMenu />
            <DesktopStory />
          </>
        )}

        {activeScreen === "story" && (
          <>
            <DesktopStory />
            <DesktopMenu />
          </>
        )}

        {activeScreen === "tracking" && <DesktopTracking />}

        {activeScreen === "profile" && <DesktopProfile />}
      </main>

      {/* Desktop Footer */}
      <DesktopFooter />

      {/* Modals & Slide-overs */}
      <DesktopFlavorModal />
      <DesktopCartDrawer />
      <DesktopCheckout />
      <AddressModal />
    </div>
  );
}
