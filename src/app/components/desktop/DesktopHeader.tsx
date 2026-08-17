import React, { useState } from "react";
import {
  ShoppingBag,
  MapPin,
  Search,
  User,
  Clock,
  Sparkles,
  ChevronDown,
  X,
  Sun,
  Moon,
  History,
} from "lucide-react";
import { useApp } from "../../context/AppContext";

export function DesktopHeader() {
  const {
    profile,
    cartCount,
    cartTotal,
    setIsCartDrawerOpen,
    activeScreen,
    setActiveScreen,
    searchQuery,
    setSearchQuery,
    searchHistory,
    addSearchQuery,
    clearSearchHistory,
    removeSearchQuery,
    isAddressModalOpen,
    setIsAddressModalOpen,
    isDarkMode,
    toggleDarkMode,
  } = useApp();

  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "var(--background)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--border)",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      {/* Top micro announcement bar */}
      <div
        style={{
          background: "var(--foreground)",
          color: "var(--background)",
          padding: "6px 24px",
          fontSize: 12,
          fontWeight: 500,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: "#FFB800" }}>★</span>
          <span>Entrega rápida em até 30 min em toda a capital de SP</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span>🌿 Ingredientes 100% Agroflorestais & Nativos</span>
          <span style={{ color: "rgba(255,255,255,0.4)" }}>|</span>
          <span>🛵 Frete Grátis acima de R$ 60</span>
        </div>
      </div>

      {/* Main navigation container */}
      <div
        style={{
          width: "80%",
          maxWidth: "100%",
          margin: "0 auto",
          padding: "14px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        {/* Left: Brand logo */}
        <div
          onClick={() => setActiveScreen("home")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              background: "#E91E8C",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 24px rgba(233, 30, 140, 0.3)",
            }}
          >
            <svg width="26" height="26" viewBox="0 0 44 44" fill="none">
              <path d="M12 30 Q22 19 32 30 L28 42 Q22 47 16 42Z" fill="white" />
              <circle cx="22" cy="21" r="9" fill="white" opacity="0.95" />
              <circle cx="16" cy="25" r="5.5" fill="white" opacity="0.72" />
              <circle cx="28" cy="25" r="5.5" fill="white" opacity="0.72" />
              <circle cx="22" cy="14" r="4" fill="white" opacity="0.55" />
            </svg>
          </div>
          <div>
            <span
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "-1.5px",
                color: "var(--foreground)",
                lineHeight: 1,
                display: "block",
              }}
            >
              MIMO
            </span>
            <span
              style={{
                fontSize: 10,
                letterSpacing: "3px",
                textTransform: "uppercase",
                fontWeight: 600,
                color: "var(--muted-foreground)",
                display: "block",
                marginTop: 2,
              }}
            >
              Sorveteria Artesanal
            </span>
          </div>
        </div>

        {/* Center: Navigation Links */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <button
            onClick={() => setActiveScreen("home")}
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              background: activeScreen === "home" ? "var(--foreground)" : "transparent",
              color: activeScreen === "home" ? "var(--background)" : "var(--foreground)",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 600,
              transition: "all 0.2s ease",
            }}
          >
            Cardápio & Sabores
          </button>
          <button
            onClick={() => setActiveScreen("story")}
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              background: activeScreen === "story" ? "var(--foreground)" : "transparent",
              color: activeScreen === "story" ? "var(--background)" : "var(--foreground)",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 600,
              transition: "all 0.2s ease",
            }}
          >
            Nossa História & Origem
          </button>
          <button
            onClick={() => setActiveScreen("tracking")}
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              background: activeScreen === "tracking" ? "var(--foreground)" : "transparent",
              color: activeScreen === "tracking" ? "var(--background)" : "var(--foreground)",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 600,
              transition: "all 0.2s ease",
            }}
          >
            Rastrear Pedido
          </button>
        </nav>

        {/* Right side: Address selector, Search, Profile, Cart */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          {/* Address pill */}
          <button
            onClick={() => setIsAddressModalOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 14px",
              borderRadius: 20,
              background: "var(--muted)",
              border: "1px solid var(--border)",
              cursor: "pointer",
              fontSize: 13,
              color: "var(--foreground)",
              fontWeight: 500,
              transition: "all 0.2s ease",
            }}
          >
            <MapPin size={15} color="#E91E8C" />
            <span>
              <strong>{profile.neighborhood}</strong>, {profile.city}
            </span>
            <span
              style={{
                fontSize: 11,
                color: "#2DC653",
                fontWeight: 700,
                background: "rgba(45,198,83,0.12)",
                padding: "2px 6px",
                borderRadius: 10,
              }}
            >
              ~25 min
            </span>
            <ChevronDown size={14} color="var(--muted-foreground)" />
          </button>

          {/* Search Bar */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: "var(--muted)",
                borderRadius: 20,
                padding: "6px 14px",
                width: searchOpen ? 220 : 160,
                transition: "width 0.25s ease",
              }}
            >
              <Search size={15} color="var(--muted-foreground)" />
              <input
                type="text"
                placeholder="Buscar sabor..."
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setSearchOpen(false)}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  if (activeScreen !== "home") {
                    setActiveScreen("home");
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    addSearchQuery(searchQuery);
                    e.currentTarget.blur();
                  }
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  fontSize: 13,
                  color: "var(--foreground)",
                  paddingLeft: 8,
                  width: "100%",
                  fontFamily: "'Outfit', sans-serif",
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    display: "flex",
                  }}
                >
                  <X size={13} color="var(--muted-foreground)" />
                </button>
              )}
            </div>

            {searchOpen && searchHistory.length > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  right: 0,
                  marginTop: 8,
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 16,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                  padding: "10px 0",
                  zIndex: 200,
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 220,
                }}
                onMouseDown={(e) => e.preventDefault()}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "4px 14px 8px",
                    borderBottom: "1px solid var(--border)",
                    marginBottom: 4,
                  }}
                >
                  <span style={{ fontSize: 11, fontWeight: 700, color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    Recentes
                  </span>
                  <button
                    onClick={() => clearSearchHistory()}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#E91E8C",
                      fontSize: 10,
                      fontWeight: 700,
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    Limpar
                  </button>
                </div>
                {searchHistory.map((query, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 14px",
                      cursor: "pointer",
                      transition: "background 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--muted)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    onClick={() => {
                      setSearchQuery(query);
                      if (activeScreen !== "home") {
                        setActiveScreen("home");
                      }
                      addSearchQuery(query);
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 0 }}>
                      <History size={13} color="var(--muted-foreground)" />
                      <span style={{ fontSize: 13, color: "var(--foreground)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {query}
                      </span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSearchQuery(query);
                      }}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "2px",
                        display: "flex",
                      }}
                    >
                      <X size={12} color="var(--muted-foreground)" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 38,
              height: 38,
              borderRadius: 19,
              background: "var(--muted)",
              color: "var(--foreground)",
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s ease",
              padding: 0,
            }}
            title={isDarkMode ? "Modo Claro" : "Modo Escuro"}
          >
            {isDarkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* Profile button - Only Avatar */}
          <button
            onClick={() => setActiveScreen("profile")}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 38,
              height: 38,
              borderRadius: 19,
              background: activeScreen === "profile" ? "var(--foreground)" : "var(--muted)",
              color: activeScreen === "profile" ? "var(--background)" : "var(--foreground)",
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s ease",
              padding: 0,
            }}
            title="Meu Perfil"
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                background: "#E91E8C",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              {profile.name
                .split(" ")
                .slice(0, 2)
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </div>
          </button>

          {/* Cart Button with slide-over trigger */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 18px",
              borderRadius: 22,
              background: "var(--foreground)",
              color: "var(--background)",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 700,
              boxShadow: "0 8px 24px rgba(28,28,28,0.25)",
              transition: "all 0.2s ease",
            }}
          >
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <ShoppingBag size={17} color="var(--background)" />
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -8,
                    right: -9,
                    background: "#E91E8C",
                    color: "white",
                    fontSize: 10,
                    fontWeight: 800,
                    borderRadius: 10,
                    padding: "1px 6px",
                    lineHeight: "14px",
                    boxShadow: "0 2px 6px rgba(233,30,140,0.5)",
                  }}
                >
                  {cartCount}
                </span>
              )}
            </div>
            <span>R$ {cartTotal}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
