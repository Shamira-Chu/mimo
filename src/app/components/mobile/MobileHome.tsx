import React from "react";
import { Search, ShoppingBag, MapPin, Plus, Sun, Moon } from "lucide-react";
import { Category, Flavor, UserProfile } from "../../data/types";
import { ILLUSTRATIONS } from "../../data/flavors";
import { useApp } from "../../context/AppContext";

export function MobileHome({
  flavors,
  category,
  setCategory,
  search,
  setSearch,
  cartCount,
  onSelectFlavor,
  onOpenCart,
  profile,
  onOpenProfile,
}: {
  flavors: Flavor[];
  category: Category;
  setCategory: (c: Category) => void;
  search: string;
  setSearch: (s: string) => void;
  cartCount: number;
  onSelectFlavor: (id: number) => void;
  onOpenCart: () => void;
  profile: UserProfile;
  onOpenProfile: () => void;
}) {
  const { isDarkMode, toggleDarkMode } = useApp();
  const categories: { id: Category; label: string }[] = [
    { id: "todos", label: "Todos" },
    { id: "frutas", label: "Frutas" },
    { id: "especiais", label: "Especiais" },
    { id: "cremes", label: "Cremes" },
  ];

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: "var(--background)", fontFamily: "'Outfit', sans-serif" }}
    >
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        {/* Top bar */}
        <div className="flex items-start justify-between px-6" style={{ paddingTop: 56, paddingBottom: 4 }}>
          <div>
            <div className="flex items-center gap-1.5" style={{ marginBottom: 4 }}>
              <MapPin size={12} color="#8B7D6B" />
              <span style={{ fontSize: 12, color: "#8B7D6B", fontWeight: 500 }}>
                {profile.neighborhood}, {profile.city}
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 26,
                fontWeight: 700,
                color: "#1C1C1C",
                lineHeight: 1.15,
              }}
            >
              Olá, {profile.name.split(" ")[0]}! 👋
              <br />
              <span style={{ fontSize: 22 }}>O que te move hoje?</span>
            </h2>
          </div>
          <div className="flex items-center gap-2" style={{ marginTop: 4 }}>
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="flex items-center justify-center"
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                background: "var(--muted)",
                color: "var(--foreground)",
                border: "none",
                cursor: "pointer",
              }}
            >
              {isDarkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Profile avatar */}
            <button
              onClick={onOpenProfile}
              className="flex items-center justify-center"
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                background: "#E91E8C",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 14,
                fontWeight: 800,
                color: "white",
              }}
            >
              {profile.name
                .split(" ")
                .slice(0, 2)
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </button>
            {/* Cart */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center justify-center"
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                background: "#1C1C1C",
                border: "none",
                cursor: "pointer",
              }}
            >
              <ShoppingBag size={17} color="white" />
              {cartCount > 0 && (
                <span
                  className="absolute flex items-center justify-center"
                  style={{
                    top: -4,
                    right: -4,
                    width: 18,
                    height: 18,
                    borderRadius: 9,
                    background: "#E91E8C",
                    fontSize: 9,
                    fontWeight: 700,
                    color: "white",
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search */}
        <div style={{ paddingLeft: 24, paddingRight: 24, marginTop: 20 }}>
          <div
            className="flex items-center gap-3"
            style={{ background: "#F0EBE3", borderRadius: 16, paddingLeft: 16, paddingRight: 16, height: 48 }}
          >
            <Search size={15} color="#8B7D6B" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar sabores..."
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                fontSize: 14,
                color: "#1C1C1C",
                fontFamily: "'Outfit', sans-serif",
              }}
            />
          </div>
        </div>

        {/* Category pills */}
        <div style={{ marginTop: 20, paddingLeft: 24, paddingRight: 24 }}>
          <div className="flex gap-2" style={{ overflowX: "auto", scrollbarWidth: "none" }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                style={{
                  flexShrink: 0,
                  height: 36,
                  paddingLeft: 18,
                  paddingRight: 18,
                  borderRadius: 18,
                  background: category === cat.id ? "#1C1C1C" : "#F0EBE3",
                  color: category === cat.id ? "white" : "#8B7D6B",
                  fontSize: 13,
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Outfit', sans-serif",
                  transition: "background 0.2s ease, color 0.2s ease",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Section label */}
        <div
          className="flex items-center justify-between"
          style={{ paddingLeft: 24, paddingRight: 24, marginTop: 24, marginBottom: 4 }}
        >
          <p style={{ fontSize: 13, fontWeight: 600, color: "#8B7D6B", letterSpacing: "0.04em", textTransform: "uppercase" }}>
            {flavors.length} sabores
          </p>
        </div>

        {/* Flavor grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
            paddingLeft: 20,
            paddingRight: 20,
            paddingBottom: 36,
          }}
        >
          {flavors.map((flavor) => {
            const Illustration = ILLUSTRATIONS[flavor.id];
            return (
              <button
                key={flavor.id}
                onClick={() => onSelectFlavor(flavor.id)}
                className="flavor-card"
                style={{
                  background: flavor.color,
                  borderRadius: 22,
                  padding: 16,
                  textAlign: "left",
                  border: "none",
                  cursor: "pointer",
                  minHeight: 210,
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                {/* Illustration */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
                  <Illustration size={88} />
                </div>
                {/* Name */}
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    lineHeight: 1.25,
                    color: flavor.dark ? "#1C1C1C" : "white",
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    marginBottom: 2,
                  }}
                >
                  {flavor.name}
                </p>
                <p
                  style={{
                    fontSize: 11,
                    lineHeight: 1.3,
                    color: flavor.dark ? "rgba(28,28,28,0.65)" : "rgba(255,255,255,0.72)",
                  }}
                >
                  {flavor.tagline}
                </p>
                {/* Price + add */}
                <div
                  className="flex items-center justify-between"
                  style={{ marginTop: "auto", paddingTop: 10 }}
                >
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 800,
                      color: flavor.dark ? "#1C1C1C" : "white",
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                    }}
                  >
                    R${flavor.price}
                  </span>
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      background: flavor.dark ? "rgba(28,28,28,0.14)" : "rgba(255,255,255,0.28)",
                    }}
                  >
                    <Plus size={14} color={flavor.dark ? "#1C1C1C" : "white"} />
                  </div>
                </div>
              </button>
            );
          })}

          {flavors.length === 0 && (
            <div
              style={{
                gridColumn: "1 / -1",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: 200,
                gap: 12,
              }}
            >
              <p style={{ fontSize: 15, color: "#8B7D6B" }}>Nenhum sabor encontrado</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
