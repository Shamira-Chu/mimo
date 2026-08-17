import React from "react";
import { Plus, Star, Sparkles, Filter, Check, Eye } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { Category, DietaryTag, Flavor } from "../../data/types";
import { ILLUSTRATIONS } from "../../data/flavors";

export function DesktopMenu() {
  const {
    filteredFlavors,
    activeCategory,
    setActiveCategory,
    dietaryFilter,
    setDietaryFilter,
    addToCart,
    setSelectedFlavor,
    setIsFlavorModalOpen,
  } = useApp();

  const categories: { id: Category; label: string; count: number }[] = [
    { id: "todos", label: "Todos os Sabores", count: 6 },
    { id: "frutas", label: "Frutas Nativas", count: 2 },
    { id: "especiais", label: "Criações Especiais", count: 3 },
    { id: "cremes", label: "Cremes & Flores", count: 1 },
  ];

  const dietaryOptions: { id: DietaryTag; label: string }[] = [
    { id: "vegano", label: "🌱 100% Vegano" },
    { id: "sem-lactose", label: "🥛 Zero Lactose" },
    { id: "organico", label: "🍃 Ingredientes Orgânicos" },
    { id: "sem-gluten", label: "🌾 Sem Glúten" },
  ];

  return (
    <section
      id="cardapio"
      style={{
        padding: "72px 28px 96px",
        maxWidth: 1280,
        margin: "0 auto",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      {/* Section Heading */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "var(--muted)",
            padding: "5px 14px",
            borderRadius: 20,
            fontSize: 12,
            fontWeight: 700,
            color: "#E91E8C",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          <Sparkles size={13} />
          <span>Gelateria Contemporânea</span>
        </div>
        <h2
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: 42,
            fontWeight: 800,
            color: "var(--foreground)",
            letterSpacing: "-1.5px",
            lineHeight: 1.1,
            marginBottom: 12,
          }}
        >
          Nossos Gelatos Artesanais
        </h2>
        <p
          style={{
            fontSize: 16,
            color: "var(--muted-foreground)",
            maxWidth: 620,
            margin: "0 auto",
            lineHeight: 1.6,
          }}
        >
          Receitas exclusivas produzidas diariamente em pequenos lotes com frutas frescas e bases 100% naturais.
        </p>
      </div>

      {/* Filter Bar */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          marginBottom: 36,
          background: "var(--card)",
          padding: 16,
          borderRadius: 24,
          boxShadow: "0 6px 24px rgba(0,0,0,0.04)",
          border: "1px solid var(--border)",
        }}
      >
        {/* Category Tabs */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: "10px 20px",
                borderRadius: 18,
                background: activeCategory === cat.id ? "var(--foreground)" : "var(--muted)",
                color: activeCategory === cat.id ? "var(--background)" : "var(--muted-foreground)",
                border: "none",
                cursor: "pointer",
                fontSize: 14,
                fontWeight: 600,
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>{cat.label}</span>
              <span
                style={{
                  fontSize: 11,
                  padding: "2px 7px",
                  borderRadius: 10,
                  background:
                    activeCategory === cat.id ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.06)",
                }}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Dietary sub-filters */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            paddingTop: 12,
            borderTop: "1px solid var(--border)",
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 600, color: "var(--muted-foreground)", marginRight: 6 }}>
            Filtros dietéticos:
          </span>
          <button
            onClick={() => setDietaryFilter(null)}
            style={{
              padding: "6px 14px",
              borderRadius: 14,
              background: dietaryFilter === null ? "#E91E8C" : "var(--muted)",
              color: dietaryFilter === null ? "white" : "var(--muted-foreground)",
              border: "none",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            Todos
          </button>
          {dietaryOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setDietaryFilter(dietaryFilter === opt.id ? null : opt.id)}
              style={{
                padding: "6px 14px",
                borderRadius: 14,
                background: dietaryFilter === opt.id ? "var(--foreground)" : "var(--muted)",
                color: dietaryFilter === opt.id ? "var(--background)" : "var(--muted-foreground)",
                border: "none",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: 6,
                transition: "all 0.2s ease",
              }}
            >
              {dietaryFilter === opt.id && <Check size={12} />}
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Flavor Grid (3 or 4 columns) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
          gap: 24,
        }}
      >
        {filteredFlavors.map((flavor) => {
          const Illustration = ILLUSTRATIONS[flavor.id];
          return (
            <div
              key={flavor.id}
              className="flavor-card"
              style={{
                background: flavor.color,
                borderRadius: 30,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 12px 36px rgba(0,0,0,0.08)",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
              }}
            >
              {/* Top meta */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                {flavor.badge ? (
                  <span
                    style={{
                      background: flavor.dark ? "rgba(28,28,28,0.14)" : "rgba(255,255,255,0.3)",
                      color: flavor.dark ? "#1C1C1C" : "white",
                      padding: "4px 12px",
                      borderRadius: 14,
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {flavor.badge}
                  </span>
                ) : (
                  <span
                    style={{
                      background: flavor.dark ? "rgba(28,28,28,0.1)" : "rgba(255,255,255,0.22)",
                      color: flavor.dark ? "#1C1C1C" : "white",
                      padding: "4px 12px",
                      borderRadius: 14,
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    📍 {flavor.origin}
                  </span>
                )}

                <div
                  style={{
                    background: flavor.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.25)",
                    padding: "4px 10px",
                    borderRadius: 14,
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    color: flavor.dark ? "#1C1C1C" : "white",
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  <Star size={12} fill="#FFB800" stroke="#FFB800" />
                  <span>{flavor.rating}</span>
                </div>
              </div>

              {/* Large Central Illustration */}
              <div
                onClick={() => {
                  setSelectedFlavor(flavor);
                  setIsFlavorModalOpen(true);
                }}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "16px 0",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    transform: "scale(1)",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <Illustration size={130} />
                </div>
              </div>

              {/* Flavor info */}
              <div style={{ marginTop: "auto" }}>
                <h3
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: 22,
                    fontWeight: 800,
                    color: flavor.dark ? "#1C1C1C" : "white",
                    lineHeight: 1.15,
                    marginBottom: 4,
                  }}
                >
                  {flavor.name}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: flavor.dark ? "rgba(28,28,28,0.72)" : "rgba(255,255,255,0.85)",
                    marginBottom: 12,
                  }}
                >
                  {flavor.tagline}
                </p>

                {/* Dietary pills */}
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
                  {flavor.ingredients.slice(0, 3).map((ing, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: 11,
                        padding: "3px 8px",
                        borderRadius: 10,
                        background: flavor.dark ? "rgba(28,28,28,0.08)" : "rgba(255,255,255,0.2)",
                        color: flavor.dark ? "#1C1C1C" : "white",
                        fontWeight: 500,
                      }}
                    >
                      {ing}
                    </span>
                  ))}
                </div>

                {/* Price and CTA */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: 12,
                    borderTop: `1px solid ${
                      flavor.dark ? "rgba(28,28,28,0.1)" : "rgba(255,255,255,0.2)"
                    }`,
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                        fontSize: 24,
                        fontWeight: 800,
                        color: flavor.dark ? "#1C1C1C" : "white",
                      }}
                    >
                      R${flavor.price}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        color: flavor.dark ? "rgba(28,28,28,0.6)" : "rgba(255,255,255,0.7)",
                        marginLeft: 4,
                      }}
                    >
                      / 120g
                    </span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button
                      onClick={() => {
                        setSelectedFlavor(flavor);
                        setIsFlavorModalOpen(true);
                      }}
                      style={{
                        height: 38,
                        padding: "0 14px",
                        borderRadius: 14,
                        background: flavor.dark ? "rgba(28,28,28,0.1)" : "rgba(255,255,255,0.25)",
                        color: flavor.dark ? "#1C1C1C" : "white",
                        border: "none",
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      <Eye size={13} />
                      <span>Detalhes</span>
                    </button>

                    <button
                      onClick={() => addToCart(flavor.id)}
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 14,
                        background: flavor.dark ? "#1C1C1C" : "white",
                        color: flavor.dark ? "white" : "#1C1C1C",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
                      }}
                    >
                      <Plus size={16} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredFlavors.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "80px 20px",
            background: "white",
            borderRadius: 24,
            border: "1px dashed #D4CAC0",
          }}
        >
          <p style={{ fontSize: 18, fontWeight: 700, color: "#1C1C1C", marginBottom: 6 }}>
            Nenhum gelato encontrado
          </p>
          <p style={{ fontSize: 14, color: "#8B7D6B", marginBottom: 18 }}>
            Tente remover alguns filtros para ver outros sabores especiais.
          </p>
          <button
            onClick={() => {
              setActiveCategory("todos");
              setDietaryFilter(null);
            }}
            style={{
              padding: "10px 20px",
              borderRadius: 16,
              background: "#1C1C1C",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Limpar Filtros
          </button>
        </div>
      )}
    </section>
  );
}
