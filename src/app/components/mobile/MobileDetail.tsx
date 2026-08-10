import React, { useState } from "react";
import { ArrowLeft, ShoppingBag, Star, Plus } from "lucide-react";
import { CartItem, Flavor } from "../../data/types";
import { ILLUSTRATIONS } from "../../data/flavors";

export function MobileDetail({
  flavor,
  cartItem,
  onBack,
  onAdd,
  onOpenCart,
  cartCount,
}: {
  flavor: Flavor;
  cartItem: CartItem | undefined;
  onBack: () => void;
  onAdd: () => void;
  onOpenCart: () => void;
  cartCount: number;
}) {
  const [tab, setTab] = useState<"sobre" | "ingredientes">("sobre");
  const Illustration = ILLUSTRATIONS[flavor.id];

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: "#FDFAF4", fontFamily: "'Outfit', sans-serif" }}
    >
      {/* Illustration header */}
      <div className="relative flex-shrink-0" style={{ height: 310, background: flavor.color }}>
        {/* Back */}
        <button
          onClick={onBack}
          className="absolute flex items-center justify-center"
          style={{
            top: 54,
            left: 20,
            width: 40,
            height: 40,
            borderRadius: 20,
            background: "rgba(0,0,0,0.16)",
            border: "none",
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          <ArrowLeft size={18} color={flavor.dark ? "#1C1C1C" : "white"} />
        </button>

        {/* Cart */}
        <button
          onClick={onOpenCart}
          className="absolute flex items-center justify-center"
          style={{
            top: 54,
            right: 20,
            width: 40,
            height: 40,
            borderRadius: 20,
            background: "rgba(0,0,0,0.16)",
            border: "none",
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          <ShoppingBag size={18} color={flavor.dark ? "#1C1C1C" : "white"} />
          {cartCount > 0 && (
            <span
              className="absolute flex items-center justify-center"
              style={{
                top: -3,
                right: -3,
                width: 18,
                height: 18,
                borderRadius: 9,
                background: "#1C1C1C",
                fontSize: 9,
                fontWeight: 700,
                color: "white",
              }}
            >
              {cartCount}
            </span>
          )}
        </button>

        {/* Large illustration */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ paddingTop: 20 }}
        >
          <Illustration size={200} />
        </div>

        {/* Bottom wave */}
        <svg
          className="absolute bottom-0 left-0 right-0"
          height="44"
          viewBox="0 0 390 44"
          fill="none"
          preserveAspectRatio="none"
          style={{ width: "100%" }}
        >
          <path d="M0 44 Q195 4 390 44 L390 44 L0 44Z" fill="#FDFAF4" />
        </svg>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none", paddingBottom: 100 }}>
        <div style={{ paddingLeft: 24, paddingRight: 24 }}>
          {/* Title + price */}
          <div className="flex items-start justify-between" style={{ marginTop: 20 }}>
            <div style={{ flex: 1, marginRight: 16 }}>
              <h1
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: 30,
                  fontWeight: 800,
                  color: "#1C1C1C",
                  lineHeight: 1.1,
                }}
              >
                {flavor.name}
              </h1>
              <p style={{ marginTop: 4, fontSize: 14, color: "#8B7D6B" }}>{flavor.tagline}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: 30,
                  fontWeight: 800,
                  color: "#1C1C1C",
                  lineHeight: 1,
                }}
              >
                R${flavor.price}
              </p>
              <p style={{ fontSize: 12, color: "#8B7D6B", marginTop: 2 }}>por porção</p>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2" style={{ marginTop: 12 }}>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={13}
                  fill={s <= Math.floor(flavor.rating) ? "#FFB800" : "none"}
                  stroke={s <= Math.floor(flavor.rating) ? "#FFB800" : "#D4C8BA"}
                />
              ))}
            </div>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1C" }}>{flavor.rating}</span>
            <span style={{ fontSize: 13, color: "#8B7D6B" }}>({flavor.reviewsCount || 300} avaliações)</span>
          </div>

          {/* Tabs */}
          <div
            className="flex gap-1"
            style={{
              marginTop: 22,
              padding: 4,
              background: "#F0EBE3",
              borderRadius: 14,
            }}
          >
            {(["sobre", "ingredientes"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  flex: 1,
                  height: 38,
                  borderRadius: 11,
                  background: tab === t ? "#1C1C1C" : "transparent",
                  color: tab === t ? "white" : "#8B7D6B",
                  fontSize: 13,
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  transition: "background 0.2s ease, color 0.2s ease",
                  fontFamily: "'Outfit', sans-serif",
                  textTransform: "capitalize",
                }}
              >
                {t === "sobre" ? "Sobre" : "Ingredientes"}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div style={{ marginTop: 20, minHeight: 80 }}>
            {tab === "sobre" && (
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "#4A4A4A" }}>{flavor.description}</p>
            )}
            {tab === "ingredientes" && (
              <div className="flex flex-wrap gap-2">
                {flavor.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 20,
                      background: "#F0EBE3",
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#4A4A4A",
                    }}
                  >
                    {ing}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Reviews */}
          <div style={{ marginTop: 28 }}>
            <h3
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 18,
                fontWeight: 700,
                color: "#1C1C1C",
                marginBottom: 14,
              }}
            >
              Avaliações recentes
            </h3>
            {flavor.reviewsList.map((rev, i) => (
              <div
                key={i}
                style={{
                  background: "#F0EBE3",
                  borderRadius: 18,
                  padding: 16,
                  marginBottom: 12,
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex items-center justify-center"
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 17,
                        background: rev.color,
                        fontSize: 13,
                        fontWeight: 700,
                        color: "white",
                      }}
                    >
                      {rev.name[0]}
                    </div>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1C" }}>{rev.name}</p>
                      <p style={{ fontSize: 11, color: "#8B7D6B" }}>{rev.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={10} fill={s <= rev.rating ? "#FFB800" : "none"} stroke="#FFB800" />
                    ))}
                  </div>
                </div>
                <p style={{ marginTop: 10, fontSize: 13, lineHeight: 1.55, color: "#4A4A4A" }}>{rev.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          paddingLeft: 24,
          paddingRight: 24,
          paddingBottom: 36,
          paddingTop: 16,
          background: "linear-gradient(to top, #FDFAF4 75%, transparent)",
        }}
      >
        <button
          onClick={onAdd}
          className="w-full flex items-center justify-center gap-2"
          style={{
            height: 56,
            borderRadius: 20,
            background: "#1C1C1C",
            color: "white",
            fontSize: 16,
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
            fontFamily: "'Outfit', sans-serif",
            transition: "transform 0.1s ease",
          }}
        >
          <Plus size={18} />
          {cartItem ? `Adicionar mais · ${cartItem.qty} no carrinho` : "Adicionar ao Carrinho"}
        </button>
      </div>
    </div>
  );
}
