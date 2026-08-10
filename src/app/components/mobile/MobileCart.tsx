import React from "react";
import { ArrowLeft, ShoppingBag, Minus, Plus, X, MapPin } from "lucide-react";
import { CartItem, Flavor, UserProfile } from "../../data/types";
import { ILLUSTRATIONS } from "../../data/flavors";

export function MobileCart({
  cart,
  flavors,
  total,
  onBack,
  onRemove,
  onUpdateQty,
  onCheckout,
  profile,
}: {
  cart: CartItem[];
  flavors: Flavor[];
  total: number;
  onBack: () => void;
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, delta: number) => void;
  onCheckout: () => void;
  profile: UserProfile;
}) {
  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: "#FDFAF4", fontFamily: "'Outfit', sans-serif" }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 flex-shrink-0"
        style={{ paddingLeft: 24, paddingRight: 24, paddingTop: 56, paddingBottom: 16 }}
      >
        <button
          onClick={onBack}
          className="flex items-center justify-center"
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            background: "#F0EBE3",
            border: "none",
            cursor: "pointer",
          }}
        >
          <ArrowLeft size={18} color="#1C1C1C" />
        </button>
        <h1
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: 28,
            fontWeight: 800,
            color: "#1C1C1C",
            flex: 1,
          }}
        >
          Meu Carrinho
        </h1>
        {cart.length > 0 && (
          <span
            style={{
              paddingLeft: 10,
              paddingRight: 10,
              paddingTop: 4,
              paddingBottom: 4,
              borderRadius: 20,
              background: "#E91E8C",
              fontSize: 12,
              fontWeight: 700,
              color: "white",
            }}
          >
            {cart.reduce((a, i) => a + i.qty, 0)} itens
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none", paddingBottom: 140 }}>
        {cart.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center"
            style={{ height: 300, gap: 16 }}
          >
            <div
              className="flex items-center justify-center"
              style={{ width: 72, height: 72, borderRadius: 36, background: "#F0EBE3" }}
            >
              <ShoppingBag size={28} color="#8B7D6B" />
            </div>
            <p style={{ fontSize: 15, fontWeight: 500, color: "#8B7D6B" }}>Seu carrinho está vazio</p>
            <button
              onClick={onBack}
              style={{
                height: 44,
                paddingLeft: 24,
                paddingRight: 24,
                borderRadius: 22,
                background: "#1C1C1C",
                color: "white",
                fontSize: 14,
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Explorar sabores
            </button>
          </div>
        ) : (
          <div style={{ paddingLeft: 20, paddingRight: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            {cart.map((item) => {
              const flavor = flavors.find((f) => f.id === item.flavorId);
              if (!flavor) return null;
              const Illustration = ILLUSTRATIONS[flavor.id];
              return (
                <div
                  key={item.flavorId}
                  className="flex items-center gap-3"
                  style={{ background: flavor.color, borderRadius: 22, padding: 14 }}
                >
                  {/* Mini illustration */}
                  <div style={{ flexShrink: 0 }}>
                    <Illustration size={58} />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: flavor.dark ? "#1C1C1C" : "white",
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {flavor.name}
                    </p>
                    <p style={{ fontSize: 12, color: flavor.dark ? "rgba(28,28,28,0.55)" : "rgba(255,255,255,0.65)", marginTop: 1 }}>
                      R$ {flavor.price} cada
                    </p>
                    {/* Qty controls */}
                    <div className="flex items-center gap-2" style={{ marginTop: 8 }}>
                      <button
                        onClick={() => onUpdateQty(item.flavorId, -1)}
                        className="flex items-center justify-center"
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          background: flavor.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.28)",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        <Minus size={12} color={flavor.dark ? "#1C1C1C" : "white"} />
                      </button>
                      <span
                        style={{
                          fontSize: 15,
                          fontWeight: 800,
                          color: flavor.dark ? "#1C1C1C" : "white",
                          width: 20,
                          textAlign: "center",
                          fontFamily: "'Bricolage Grotesque', sans-serif",
                        }}
                      >
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.flavorId, 1)}
                        className="flex items-center justify-center"
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          background: flavor.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.28)",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        <Plus size={12} color={flavor.dark ? "#1C1C1C" : "white"} />
                      </button>
                    </div>
                  </div>

                  {/* Price + remove */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      gap: 8,
                      flexShrink: 0,
                    }}
                  >
                    <button
                      onClick={() => onRemove(item.flavorId)}
                      className="flex items-center justify-center"
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 14,
                        background: flavor.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.28)",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      <X size={12} color={flavor.dark ? "#1C1C1C" : "white"} />
                    </button>
                    <p
                      style={{
                        fontSize: 17,
                        fontWeight: 800,
                        color: flavor.dark ? "#1C1C1C" : "white",
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                      }}
                    >
                      R${flavor.price * item.qty}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Order summary */}
            <div
              style={{
                background: "#F0EBE3",
                borderRadius: 22,
                padding: 20,
                marginTop: 4,
              }}
            >
              <p
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#1C1C1C",
                  marginBottom: 14,
                }}
              >
                Resumo do pedido
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 14, color: "#8B7D6B" }}>Subtotal</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#1C1C1C" }}>R$ {total}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontSize: 14, color: "#8B7D6B" }}>Entrega</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#2DC653" }}>Grátis</span>
              </div>
              <div
                style={{
                  height: 1,
                  background: "rgba(28,28,28,0.1)",
                  marginBottom: 14,
                }}
              />
              <div className="flex items-center justify-between">
                <span style={{ fontSize: 16, fontWeight: 700, color: "#1C1C1C" }}>Total</span>
                <span
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: 26,
                    fontWeight: 800,
                    color: "#1C1C1C",
                  }}
                >
                  R$ {total}
                </span>
              </div>
            </div>

            {/* Delivery note */}
            <div
              className="flex items-center gap-2"
              style={{
                background: "#FFF8E1",
                borderRadius: 16,
                padding: 14,
                marginTop: 0,
              }}
            >
              <MapPin size={14} color="#FFB800" />
              <p style={{ fontSize: 13, color: "#8B7D6B" }}>
                <span style={{ fontWeight: 600, color: "#1C1C1C" }}>{profile.neighborhood}, {profile.city}</span> · Entrega em ~25 min
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Checkout CTA */}
      {cart.length > 0 && (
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
            onClick={onCheckout}
            className="w-full flex items-center justify-center"
            style={{
              height: 56,
              borderRadius: 20,
              background: "#E91E8C",
              color: "white",
              fontSize: 16,
              fontWeight: 700,
              border: "none",
              cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
              boxShadow: "0 12px 36px rgba(233,30,140,0.32)",
              transition: "transform 0.1s ease",
            }}
          >
            Finalizar Pedido · R$ {total}
          </button>
        </div>
      )}
    </div>
  );
}
