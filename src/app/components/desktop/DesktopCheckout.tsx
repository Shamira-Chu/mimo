import React, { useState, useEffect } from "react";
import {
  X,
  CreditCard,
  Wallet,
  Check,
  Copy,
  MapPin,
  Clock,
  ShieldCheck,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../../context/AppContext";
import { QRCodeSVG } from "../common/QRCodeSVG";
import { ILLUSTRATIONS, PORTION_OPTIONS } from "../../data/flavors";

type PayMethod = "pix" | "cartao" | "voucher";

export function DesktopCheckout() {
  const {
    cart,
    cartTotal,
    flavors,
    profile,
    isCheckoutOpen,
    setIsCheckoutOpen,
    confirmOrder,
  } = useApp();

  const [paymentMethod, setPaymentMethod] = useState<PayMethod>("pix");
  const [pixTimer, setPixTimer] = useState(9 * 60 + 59);
  const [copied, setCopied] = useState(false);

  // Card fields
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardFlipped, setCardFlipped] = useState(false);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const interval = setInterval(() => {
      setPixTimer((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [isCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const pixMinutes = Math.floor(pixTimer / 60);
  const pixSeconds = pixTimer % 60;
  const PIX_CODE = "00020126580014br.gov.bcb.pix0136mimo-gelatos-artesanais@pix.com.br5204000053039865405";

  const handleCopyPix = () => {
    navigator.clipboard?.writeText?.(PIX_CODE);
    setCopied(true);
    toast.success("Código PIX copiado!", {
      description: "Cole no app do seu banco para pagar instantaneamente.",
    });
    setTimeout(() => setCopied(false), 3000);
  };

  const handleConfirm = () => {
    confirmOrder(paymentMethod);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 700,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(10, 10, 10, 0.7)",
        backdropFilter: "blur(8px)",
        padding: 24,
        fontFamily: "'Outfit', sans-serif",
      }}
      onClick={() => setIsCheckoutOpen(false)}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 960,
          maxHeight: "92vh",
          background: "#FDFAF4",
          borderRadius: 36,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          boxShadow: "0 32px 80px rgba(0,0,0,0.35)",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsCheckoutOpen(false)}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            zIndex: 10,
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

        {/* Left: Payment & Address Form */}
        <div
          style={{
            padding: "36px 36px",
            overflowY: "auto",
            maxHeight: "92vh",
            borderRight: "1px solid rgba(28,28,28,0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 26,
                fontWeight: 800,
                color: "#1C1C1C",
              }}
            >
              Finalizar Pagamento
            </h2>
          </div>

          {/* Delivery Address Review */}
          <div
            style={{
              background: "white",
              borderRadius: 20,
              padding: 16,
              marginBottom: 24,
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#8B7D6B", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Endereço de Entrega
              </span>
              <span style={{ fontSize: 12, color: "#2DC653", fontWeight: 700 }}>
                ~25 min estimado
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  background: "#FFB800",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <MapPin size={16} color="white" />
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1C" }}>
                  {profile.street}{profile.complement ? `, ${profile.complement}` : ""}
                </p>
                <p style={{ fontSize: 12, color: "#8B7D6B" }}>
                  {profile.neighborhood} · {profile.city}
                </p>
              </div>
            </div>
          </div>

          {/* Payment Method Tabs */}
          <div style={{ marginBottom: 20 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#8B7D6B", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 10 }}>
              Forma de Pagamento
            </span>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[
                { id: "pix", label: "PIX Instantâneo", icon: <Wallet size={16} /> },
                { id: "cartao", label: "Cartão de Crédito", icon: <CreditCard size={16} /> },
                { id: "voucher", label: "Vale Refeição", icon: <Check size={16} /> },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPaymentMethod(m.id as PayMethod)}
                  style={{
                    padding: "12px 14px",
                    borderRadius: 16,
                    background: paymentMethod === m.id ? "#1C1C1C" : "white",
                    color: paymentMethod === m.id ? "white" : "#1C1C1C",
                    border: "1px solid rgba(28,28,28,0.08)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12,
                    fontWeight: 700,
                    transition: "all 0.2s ease",
                  }}
                >
                  {m.icon}
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* PIX View */}
          {paymentMethod === "pix" && (
            <div
              style={{
                background: "white",
                borderRadius: 24,
                padding: 24,
                textAlign: "center",
                border: "1px solid rgba(28,28,28,0.06)",
              }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#DCFCE7", color: "#16A34A", padding: "4px 12px", borderRadius: 12, fontSize: 12, fontWeight: 700, marginBottom: 16 }}>
                <Clock size={12} />
                <span>Expira em {pixMinutes}:{String(pixSeconds).padStart(2, "0")}</span>
              </div>

              {/* QR Code */}
              <div
                style={{
                  display: "inline-block",
                  padding: 16,
                  background: "#FFF",
                  borderRadius: 20,
                  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                  border: "1px solid rgba(28,28,28,0.08)",
                  marginBottom: 16,
                }}
              >
                <QRCodeSVG size={150} />
              </div>

              <p style={{ fontSize: 13, color: "#5A524A", marginBottom: 14 }}>
                Escaneie o QR Code com o aplicativo do seu banco ou use o botão abaixo:
              </p>

              <button
                onClick={handleCopyPix}
                style={{
                  width: "100%",
                  height: 44,
                  borderRadius: 14,
                  background: copied ? "#2DC653" : "#F0EBE3",
                  color: copied ? "white" : "#1C1C1C",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transition: "all 0.2s ease",
                }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? "Código PIX Copiado!" : "Copiar Código PIX Copia & Cola"}</span>
              </button>
            </div>
          )}

          {/* Credit Card View */}
          {paymentMethod === "cartao" && (
            <div>
              {/* Virtual Card Preview */}
              <div
                style={{
                  background: "linear-gradient(135deg, #E91E8C 0%, #3D1F6B 100%)",
                  borderRadius: 22,
                  padding: 22,
                  color: "white",
                  marginBottom: 20,
                  boxShadow: "0 12px 32px rgba(233,30,140,0.3)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "2px", opacity: 0.8 }}>
                    MIMO CARD
                  </span>
                  <span style={{ fontSize: 16, fontWeight: 800, fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                    VISA
                  </span>
                </div>
                <p style={{ fontSize: 18, letterSpacing: "3px", fontFamily: "monospace", marginBottom: 18 }}>
                  {cardNumber || "•••• •••• •••• 4242"}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <span style={{ fontSize: 9, opacity: 0.7, textTransform: "uppercase", display: "block" }}>
                      Titular
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>
                      {cardName || profile.name.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize: 9, opacity: 0.7, textTransform: "uppercase", display: "block" }}>
                      Validade
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>
                      {cardExpiry || "08/29"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Form fields */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <input
                  type="text"
                  placeholder="Número do Cartão"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 14,
                    background: "white",
                    border: "1px solid rgba(28,28,28,0.1)",
                    fontSize: 13,
                    outline: "none",
                  }}
                />
                <input
                  type="text"
                  placeholder="Nome Impresso no Cartão"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 14,
                    background: "white",
                    border: "1px solid rgba(28,28,28,0.1)",
                    fontSize: 13,
                    outline: "none",
                  }}
                />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <input
                    type="text"
                    placeholder="Validade (MM/AA)"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    style={{
                      padding: "12px 16px",
                      borderRadius: 14,
                      background: "white",
                      border: "1px solid rgba(28,28,28,0.1)",
                      fontSize: 13,
                      outline: "none",
                    }}
                  />
                  <input
                    type="password"
                    maxLength={4}
                    placeholder="CVV"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    style={{
                      padding: "12px 16px",
                      borderRadius: 14,
                      background: "white",
                      border: "1px solid rgba(28,28,28,0.1)",
                      fontSize: 13,
                      outline: "none",
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Voucher View */}
          {paymentMethod === "voucher" && (
            <div style={{ background: "white", borderRadius: 20, padding: 20, border: "1px solid rgba(28,28,28,0.06)" }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1C", marginBottom: 8 }}>
                Aceitamos Alelo, Sodexo, Ticket e VR Refeição
              </p>
              <p style={{ fontSize: 13, color: "#8B7D6B", marginBottom: 14 }}>
                Insira o número do seu cartão de benefícios para autorização em tempo real:
              </p>
              <input
                type="text"
                placeholder="Número do Cartão Refeição"
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  borderRadius: 14,
                  background: "#F0EBE3",
                  border: "none",
                  fontSize: 13,
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>
          )}
        </div>

        {/* Right: Order Summary & Confirm Action */}
        <div
          style={{
            background: "#F5EFE6",
            padding: "36px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: "#1C1C1C",
                marginBottom: 16,
              }}
            >
              Resumo do Pedido
            </h3>

            {/* Items list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 240, overflowY: "auto", marginBottom: 20 }}>
              {cart.map((item) => {
                const f = flavors.find((flavor) => flavor.id === item.flavorId);
                if (!f) return null;
                const Ill = ILLUSTRATIONS[f.id];
                const sizeOption = PORTION_OPTIONS.find((s) => s.id === (item.size || "copinho"));
                const price = Math.round(f.price * (sizeOption ? sizeOption.priceMultiplier : 1)) * item.qty;

                return (
                  <div
                    key={`${item.flavorId}-${item.size}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      background: "white",
                      padding: 10,
                      borderRadius: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        background: f.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Ill size={30} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1C", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {f.name}
                      </p>
                      <p style={{ fontSize: 11, color: "#8B7D6B" }}>
                        {item.qty}x {sizeOption?.name}
                      </p>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 800, fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                      R${price}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Pricing breakdown */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 14, borderTop: "1px solid rgba(28,28,28,0.1)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#7A6F62" }}>
                <span>Subtotal</span>
                <span>R$ {cartTotal}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#7A6F62" }}>
                <span>Taxa de Entrega</span>
                <span style={{ color: "#2DC653", fontWeight: 700 }}>Grátis</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#1C1C1C",
                  paddingTop: 10,
                  borderTop: "1px solid rgba(28,28,28,0.1)",
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                }}
              >
                <span>Total</span>
                <span>R$ {cartTotal}</span>
              </div>
            </div>
          </div>

          {/* Confirm Button */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center", marginBottom: 12, color: "#8B7D6B", fontSize: 12 }}>
              <ShieldCheck size={14} color="#2DC653" />
              <span>Ambiente 100% Seguro & Criptografado</span>
            </div>

            <button
              onClick={handleConfirm}
              style={{
                width: "100%",
                height: 54,
                borderRadius: 20,
                background: "#2DC653",
                color: "white",
                border: "none",
                cursor: "pointer",
                fontSize: 16,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                boxShadow: "0 12px 32px rgba(45,198,83,0.35)",
              }}
            >
              <Check size={20} strokeWidth={2.5} />
              <span>Confirmar Pedido · R${cartTotal}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
