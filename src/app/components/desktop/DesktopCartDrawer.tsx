import React, { useState } from "react";
import { X, ShoppingBag, Plus, Minus, ArrowRight, MapPin, Tag, Check, Sparkles } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { ILLUSTRATIONS, PORTION_OPTIONS } from "../../data/flavors";

export function DesktopCartDrawer() {
  const {
    cart,
    cartCount,
    cartTotal,
    flavors,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    setIsCheckoutOpen,
    updateQty,
    removeFromCart,
    profile,
    setIsAddressModalOpen,
  } = useApp();

  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  if (!isCartDrawerOpen) return null;

  const FREE_SHIPPING_GOAL = 60;
  const progressPercent = Math.min(100, Math.round((cartTotal / FREE_SHIPPING_GOAL) * 100));
  const remainingForFree = Math.max(0, FREE_SHIPPING_GOAL - cartTotal);

  const discount = couponApplied ? Math.round(cartTotal * 0.1) : 0;
  const finalTotal = Math.max(0, cartTotal - discount);

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === "MIMO10") {
      setCouponApplied(true);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 600,
        display: "flex",
        justifyContent: "flex-end",
        background: "rgba(10, 10, 10, 0.6)",
        backdropFilter: "blur(6px)",
        fontFamily: "'Outfit', sans-serif",
      }}
      onClick={() => setIsCartDrawerOpen(false)}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 460,
          height: "100%",
          background: "#FDFAF4",
          boxShadow: "-16px 0 48px rgba(0,0,0,0.2)",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          animation: "slideInRight 0.3s ease-out",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: "24px 28px 20px",
            borderBottom: "1px solid rgba(28,28,28,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 12,
                background: "#1C1C1C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ShoppingBag size={18} color="white" />
            </div>
            <div>
              <h3
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#1C1C1C",
                  lineHeight: 1.1,
                }}
              >
                Meu Carrinho
              </h3>
              <p style={{ fontSize: 12, color: "#8B7D6B" }}>
                {cartCount} {cartCount === 1 ? "item selecionado" : "itens selecionados"}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCartDrawerOpen(false)}
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              background: "#F0EBE3",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X size={18} color="#1C1C1C" />
          </button>
        </div>

        {/* Free shipping goal bar */}
        <div
          style={{
            padding: "14px 28px",
            background: "#F5EFE6",
            borderBottom: "1px solid rgba(28,28,28,0.06)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#1C1C1C" }}>
              {remainingForFree === 0 ? (
                <span style={{ color: "#2DC653", display: "flex", alignItems: "center", gap: 4 }}>
                  <Sparkles size={14} /> Parabéns! Você ganhou Frete Grátis!
                </span>
              ) : (
                `Faltam R$ ${remainingForFree} para Frete Grátis`
              )}
            </span>
            <span style={{ fontSize: 11, color: "#8B7D6B", fontWeight: 700 }}>
              {progressPercent}%
            </span>
          </div>
          <div
            style={{
              width: "100%",
              height: 6,
              borderRadius: 3,
              background: "rgba(28,28,28,0.1)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progressPercent}%`,
                height: "100%",
                background: remainingForFree === 0 ? "#2DC653" : "#E91E8C",
                borderRadius: 3,
                transition: "width 0.3s ease",
              }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {cart.length === 0 ? (
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                padding: "60px 0",
              }}
            >
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 40,
                  background: "#F0EBE3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ShoppingBag size={32} color="#8B7D6B" />
              </div>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: 16, fontWeight: 700, color: "#1C1C1C", marginBottom: 4 }}>
                  Seu carrinho está vazio
                </p>
                <p style={{ fontSize: 13, color: "#8B7D6B", maxWidth: 220 }}>
                  Explore nossos sabores artesanais e adicione porções geladas.
                </p>
              </div>
              <button
                onClick={() => setIsCartDrawerOpen(false)}
                style={{
                  padding: "10px 22px",
                  borderRadius: 20,
                  background: "#1C1C1C",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                Ver Sabores
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const flavor = flavors.find((f) => f.id === item.flavorId);
              if (!flavor) return null;
              const Illustration = ILLUSTRATIONS[flavor.id];
              const sizeOption = PORTION_OPTIONS.find((s) => s.id === (item.size || "copinho"));
              const itemUnitPrice = Math.round(flavor.price * (sizeOption ? sizeOption.priceMultiplier : 1));

              return (
                <div
                  key={`${item.flavorId}-${item.size}`}
                  style={{
                    background: flavor.color,
                    borderRadius: 22,
                    padding: 14,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    position: "relative",
                  }}
                >
                  {/* Thumbnail illustration */}
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 16,
                      background: flavor.dark ? "rgba(28,28,28,0.08)" : "rgba(255,255,255,0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Illustration size={48} />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                        fontSize: 15,
                        fontWeight: 700,
                        color: flavor.dark ? "#1C1C1C" : "white",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {flavor.name}
                    </p>
                    <p
                      style={{
                        fontSize: 12,
                        color: flavor.dark ? "rgba(28,28,28,0.7)" : "rgba(255,255,255,0.8)",
                        marginBottom: 8,
                      }}
                    >
                      {sizeOption?.name} ({sizeOption?.weight}) · R${itemUnitPrice}
                    </p>

                    {/* Stepper */}
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <button
                        onClick={() => updateQty(item.flavorId, -1)}
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 8,
                          background: flavor.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.3)",
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: flavor.dark ? "#1C1C1C" : "white",
                        }}
                      >
                        <Minus size={12} />
                      </button>
                      <span
                        style={{
                          fontSize: 14,
                          fontWeight: 800,
                          color: flavor.dark ? "#1C1C1C" : "white",
                          minWidth: 20,
                          textAlign: "center",
                          fontFamily: "'Bricolage Grotesque', sans-serif",
                        }}
                      >
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.flavorId, 1)}
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 8,
                          background: flavor.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.3)",
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: flavor.dark ? "#1C1C1C" : "white",
                        }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Price & Remove */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
                    <button
                      onClick={() => removeFromCart(item.flavorId)}
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: 13,
                        background: flavor.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.3)",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: flavor.dark ? "#1C1C1C" : "white",
                      }}
                    >
                      <X size={12} />
                    </button>
                    <span
                      style={{
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                        fontSize: 17,
                        fontWeight: 800,
                        color: flavor.dark ? "#1C1C1C" : "white",
                      }}
                    >
                      R${itemUnitPrice * item.qty}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer with totals & checkout */}
        {cart.length > 0 && (
          <div
            style={{
              padding: "20px 28px 28px",
              borderTop: "1px solid rgba(28,28,28,0.08)",
              background: "white",
            }}
          >
            {/* Delivery address row */}
            <div
              onClick={() => setIsAddressModalOpen(true)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 12px",
                borderRadius: 14,
                background: "#F5EFE6",
                cursor: "pointer",
                marginBottom: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MapPin size={14} color="#E91E8C" />
                <span style={{ fontSize: 12, color: "#1C1C1C", fontWeight: 600 }}>
                  {profile.street}, {profile.neighborhood}
                </span>
              </div>
              <span style={{ fontSize: 11, color: "#E91E8C", fontWeight: 700 }}>Alterar</span>
            </div>

            {/* Coupon input */}
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#F0EBE3",
                  borderRadius: 14,
                  padding: "0 12px",
                  height: 40,
                }}
              >
                <Tag size={14} color="#8B7D6B" />
                <input
                  type="text"
                  placeholder="Cupom (ex: MIMO10)"
                  value={couponCode}
                  disabled={couponApplied}
                  onChange={(e) => setCouponCode(e.target.value)}
                  style={{
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    fontSize: 12,
                    color: "#1C1C1C",
                    width: "100%",
                    textTransform: "uppercase",
                  }}
                />
              </div>
              <button
                onClick={handleApplyCoupon}
                disabled={couponApplied || !couponCode}
                style={{
                  padding: "0 16px",
                  borderRadius: 14,
                  background: couponApplied ? "#2DC653" : "#1C1C1C",
                  color: "white",
                  border: "none",
                  cursor: couponApplied ? "default" : "pointer",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {couponApplied ? "Aplicado!" : "Aplicar"}
              </button>
            </div>

            {/* Breakdown */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#7A6F62" }}>
                <span>Subtotal</span>
                <span>R$ {cartTotal}</span>
              </div>
              {couponApplied && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#2DC653" }}>
                  <span>Desconto (10%)</span>
                  <span>- R$ {discount}</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#7A6F62" }}>
                <span>Entrega Expressa</span>
                <span style={{ color: "#2DC653", fontWeight: 700 }}>Grátis</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 18,
                  fontWeight: 800,
                  color: "#1C1C1C",
                  paddingTop: 10,
                  borderTop: "1px solid rgba(28,28,28,0.08)",
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                }}
              >
                <span>Total</span>
                <span>R$ {finalTotal}</span>
              </div>
            </div>

            {/* Checkout Trigger */}
            <button
              onClick={() => {
                setIsCartDrawerOpen(false);
                setIsCheckoutOpen(true);
              }}
              style={{
                width: "100%",
                height: 52,
                borderRadius: 18,
                background: "#E91E8C",
                color: "white",
                border: "none",
                cursor: "pointer",
                fontSize: 15,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                boxShadow: "0 10px 28px rgba(233,30,140,0.35)",
              }}
            >
              <span>Finalizar Pedido · R$ {finalTotal}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
