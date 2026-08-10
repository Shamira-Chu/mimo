import React, { useState } from "react";
import { X, Star, Plus, Minus, Check, MapPin, Sparkles, Heart } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PortionSize } from "../../data/types";
import { ILLUSTRATIONS, PORTION_OPTIONS } from "../../data/flavors";

export function DesktopFlavorModal() {
  const {
    selectedFlavor,
    isFlavorModalOpen,
    setIsFlavorModalOpen,
    addToCart,
  } = useApp();

  const [selectedSize, setSelectedSize] = useState<PortionSize>("copinho");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"detalhes" | "avaliacoes">("detalhes");

  if (!isFlavorModalOpen || !selectedFlavor) return null;

  const Illustration = ILLUSTRATIONS[selectedFlavor.id];
  const sizeOption = PORTION_OPTIONS.find((s) => s.id === selectedSize) || PORTION_OPTIONS[0];
  const calculatedPrice = Math.round(selectedFlavor.price * sizeOption.priceMultiplier * quantity);

  const handleAdd = () => {
    addToCart(selectedFlavor.id, quantity, selectedSize);
    setIsFlavorModalOpen(false);
    setQuantity(1);
  };

  const sensoryMetrics = [
    { label: "Doçura", value: selectedFlavor.sensory.sweetness },
    { label: "Acidez", value: selectedFlavor.sensory.acidity },
    { label: "Cremosidade", value: selectedFlavor.sensory.creaminess },
    { label: "Intensidade", value: selectedFlavor.sensory.intensity },
  ];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 500,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(10, 10, 10, 0.65)",
        backdropFilter: "blur(8px)",
        padding: 24,
        fontFamily: "'Outfit', sans-serif",
      }}
      onClick={() => setIsFlavorModalOpen(false)}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 900,
          maxHeight: "90vh",
          background: "#FDFAF4",
          borderRadius: 36,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "400px 1fr",
          boxShadow: "0 32px 80px rgba(0,0,0,0.35)",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsFlavorModalOpen(false)}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            zIndex: 10,
            width: 40,
            height: 40,
            borderRadius: 20,
            background: "rgba(28,28,28,0.08)",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#1C1C1C",
          }}
        >
          <X size={20} />
        </button>

        {/* Left Column: Color & Big Art & Sensory Profile */}
        <div
          style={{
            background: selectedFlavor.color,
            padding: "40px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Top Origin Tag */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: selectedFlavor.dark ? "rgba(28,28,28,0.15)" : "rgba(255,255,255,0.3)",
              color: selectedFlavor.dark ? "#1C1C1C" : "white",
              padding: "6px 14px",
              borderRadius: 16,
              fontSize: 12,
              fontWeight: 700,
              alignSelf: "flex-start",
            }}
          >
            <MapPin size={13} />
            <span>{selectedFlavor.origin}</span>
          </div>

          {/* Big Illustration */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "30px 0",
            }}
          >
            <Illustration size={210} />
          </div>

          {/* Sensory Radar / Bars */}
          <div
            style={{
              background: selectedFlavor.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.22)",
              borderRadius: 20,
              padding: "16px 20px",
              backdropFilter: "blur(4px)",
            }}
          >
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: selectedFlavor.dark ? "#1C1C1C" : "white",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: 10,
              }}
            >
              Perfil Sensorial
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {sensoryMetrics.map((m, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontSize: 12,
                      color: selectedFlavor.dark ? "rgba(28,28,28,0.75)" : "rgba(255,255,255,0.85)",
                      fontWeight: 500,
                    }}
                  >
                    {m.label}
                  </span>
                  <div style={{ display: "flex", gap: 4 }}>
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <div
                        key={dot}
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: 4,
                          background:
                            dot <= m.value
                              ? selectedFlavor.dark
                                ? "#1C1C1C"
                                : "white"
                              : selectedFlavor.dark
                              ? "rgba(28,28,28,0.15)"
                              : "rgba(255,255,255,0.3)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Details, Sizing, Add CTA */}
        <div
          style={{
            padding: "36px 36px 32px",
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
            maxHeight: "90vh",
          }}
        >
          {/* Header */}
          <div style={{ marginBottom: 16, paddingRight: 40 }}>
            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 32,
                fontWeight: 800,
                color: "#1C1C1C",
                lineHeight: 1.1,
                marginBottom: 4,
              }}
            >
              {selectedFlavor.name}
            </h2>
            <p style={{ fontSize: 15, color: "#8B7D6B", fontWeight: 500 }}>
              {selectedFlavor.tagline}
            </p>
          </div>

          {/* Rating */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <div style={{ display: "flex", gap: 2 }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={14}
                  fill={s <= Math.floor(selectedFlavor.rating) ? "#FFB800" : "none"}
                  stroke={s <= Math.floor(selectedFlavor.rating) ? "#FFB800" : "#D4CAC0"}
                />
              ))}
            </div>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1C" }}>
              {selectedFlavor.rating}
            </span>
            <span style={{ fontSize: 13, color: "#8B7D6B" }}>
              ({selectedFlavor.reviewsCount} avaliações)
            </span>
          </div>

          {/* Tabs */}
          <div
            style={{
              display: "flex",
              gap: 8,
              background: "#F0EBE3",
              padding: 4,
              borderRadius: 14,
              marginBottom: 18,
            }}
          >
            <button
              onClick={() => setActiveTab("detalhes")}
              style={{
                flex: 1,
                padding: "8px 0",
                borderRadius: 10,
                background: activeTab === "detalhes" ? "#1C1C1C" : "transparent",
                color: activeTab === "detalhes" ? "white" : "#7A6F62",
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              Sobre o Sabor
            </button>
            <button
              onClick={() => setActiveTab("avaliacoes")}
              style={{
                flex: 1,
                padding: "8px 0",
                borderRadius: 10,
                background: activeTab === "avaliacoes" ? "#1C1C1C" : "transparent",
                color: activeTab === "avaliacoes" ? "white" : "#7A6F62",
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              Avaliações ({selectedFlavor.reviewsList.length})
            </button>
          </div>

          {/* Tab 1: Details */}
          {activeTab === "detalhes" && (
            <div style={{ marginBottom: 20 }}>
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: "#4A453F",
                  marginBottom: 16,
                }}
              >
                {selectedFlavor.description}
              </p>

              <p
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#8B7D6B",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: 8,
                }}
              >
                Ingredientes & Origem
              </p>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
                {selectedFlavor.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 14,
                      background: "#F0EBE3",
                      fontSize: 12,
                      fontWeight: 500,
                      color: "#1C1C1C",
                    }}
                  >
                    {ing}
                  </span>
                ))}
              </div>

              {/* Portion Selector */}
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#8B7D6B",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: 8,
                }}
              >
                Escolha o Tamanho
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                  marginBottom: 20,
                }}
              >
                {PORTION_OPTIONS.map((opt) => {
                  const isSelected = selectedSize === opt.id;
                  const price = Math.round(selectedFlavor.price * opt.priceMultiplier);
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setSelectedSize(opt.id)}
                      style={{
                        padding: "10px 14px",
                        borderRadius: 16,
                        background: isSelected ? "#1C1C1C" : "#F0EBE3",
                        color: isSelected ? "white" : "#1C1C1C",
                        border: "none",
                        cursor: "pointer",
                        textAlign: "left",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 700 }}>{opt.name}</p>
                        <p
                          style={{
                            fontSize: 11,
                            color: isSelected ? "rgba(255,255,255,0.7)" : "#8B7D6B",
                          }}
                        >
                          {opt.weight}
                        </p>
                      </div>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 800,
                          fontFamily: "'Bricolage Grotesque', sans-serif",
                        }}
                      >
                        R${price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 2: Reviews */}
          {activeTab === "avaliacoes" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
              {selectedFlavor.reviewsList.map((rev, i) => (
                <div
                  key={i}
                  style={{
                    background: "#F0EBE3",
                    padding: 14,
                    borderRadius: 16,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 13,
                          background: rev.color,
                          color: "white",
                          fontSize: 11,
                          fontWeight: 800,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {rev.name[0]}
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1C" }}>{rev.name}</span>
                    </div>
                    <span style={{ fontSize: 11, color: "#8B7D6B" }}>{rev.date}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "#4A453F", lineHeight: 1.4 }}>{rev.text}</p>
                </div>
              ))}
            </div>
          )}

          {/* Footer CTA & Stepper */}
          <div
            style={{
              marginTop: "auto",
              paddingTop: 18,
              borderTop: "1px solid rgba(28,28,28,0.08)",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            {/* Stepper */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: "#F0EBE3",
                borderRadius: 16,
                padding: 4,
              }}
            >
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1C1C1C",
                }}
              >
                <Minus size={15} />
              </button>
              <span
                style={{
                  width: 32,
                  textAlign: "center",
                  fontSize: 16,
                  fontWeight: 800,
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                }}
              >
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1C1C1C",
                }}
              >
                <Plus size={15} />
              </button>
            </div>

            {/* Add Button */}
            <button
              onClick={handleAdd}
              style={{
                flex: 1,
                height: 52,
                borderRadius: 18,
                background: "#1C1C1C",
                color: "white",
                border: "none",
                cursor: "pointer",
                fontSize: 15,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                boxShadow: "0 8px 24px rgba(28,28,28,0.25)",
              }}
            >
              <Plus size={18} strokeWidth={2.5} />
              <span>Adicionar ao Pedido · R${calculatedPrice}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
