import React, { useState, useEffect } from "react";
import { ArrowLeft, Wallet, CreditCard, Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { CartItem, Flavor } from "../../data/types";
import { QRCodeSVG } from "../common/QRCodeSVG";

type PayMethod = "pix" | "card" | "voucher";

export function MobilePayment({
  total,
  cart,
  flavors,
  onBack,
  onConfirm,
}: {
  total: number;
  cart: CartItem[];
  flavors: Flavor[];
  onBack: () => void;
  onConfirm: () => void;
}) {
  const [method, setMethod] = useState<PayMethod>("pix");
  const [pixTimer, setPixTimer] = useState(9 * 60 + 47);
  const [copied, setCopied] = useState(false);
  const [cardNum, setCardNum] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  useEffect(() => {
    const t = setInterval(() => setPixTimer((p) => Math.max(0, p - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const pixMin = Math.floor(pixTimer / 60);
  const pixSec = pixTimer % 60;
  const PIX_KEY = "mimo@sorveteria.com.br";

  const methods: { id: PayMethod; label: string; icon: React.ReactNode }[] = [
    { id: "pix", label: "PIX", icon: <Wallet size={14} /> },
    { id: "card", label: "Cartão", icon: <CreditCard size={14} /> },
    { id: "voucher", label: "Vale", icon: <Check size={14} /> },
  ];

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
          }}
        >
          Pagamento
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none", paddingBottom: 140 }}>
        {/* Method selector */}
        <div style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 20 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 8,
              background: "#F0EBE3",
              padding: 4,
              borderRadius: 16,
            }}
          >
            {methods.map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                style={{
                  height: 40,
                  borderRadius: 12,
                  background: method === m.id ? "#1C1C1C" : "transparent",
                  color: method === m.id ? "white" : "#8B7D6B",
                  fontSize: 13,
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                {m.icon}
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* PIX View */}
        {method === "pix" && (
          <div style={{ paddingLeft: 20, paddingRight: 20, display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                background: "white",
                borderRadius: 24,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                border: "1px solid rgba(28,28,28,0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: "#DCFCE7",
                  color: "#16A34A",
                  padding: "4px 12px",
                  borderRadius: 12,
                  fontSize: 12,
                  fontWeight: 700,
                  marginBottom: 16,
                }}
              >
                <span>Expira em {pixMin}:{String(pixSec).padStart(2, "0")}</span>
              </div>

              <div
                style={{
                  padding: 12,
                  background: "white",
                  borderRadius: 16,
                  border: "1px solid rgba(28,28,28,0.08)",
                  marginBottom: 16,
                }}
              >
                <QRCodeSVG size={140} />
              </div>

              <p style={{ fontSize: 13, color: "#8B7D6B", textAlign: "center", marginBottom: 14 }}>
                Escaneie o QR Code ou copie a chave PIX abaixo:
              </p>

              <button
                onClick={() => {
                  navigator.clipboard?.writeText?.(PIX_KEY);
                  setCopied(true);
                  toast.success("Chave PIX copiada!");
                  setTimeout(() => setCopied(false), 2500);
                }}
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
                }}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? "Chave Copiada!" : "Copiar Chave PIX"}</span>
              </button>
            </div>
          </div>
        )}

        {/* Card View */}
        {method === "card" && (
          <div style={{ paddingLeft: 20, paddingRight: 20, display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                background: "linear-gradient(135deg, #E91E8C 0%, #3D1F6B 100%)",
                borderRadius: 20,
                padding: 18,
                color: "white",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
                <span style={{ fontSize: 11, letterSpacing: "2px", opacity: 0.8 }}>MIMO CARD</span>
                <span style={{ fontSize: 14, fontWeight: 800 }}>VISA</span>
              </div>
              <p style={{ fontSize: 16, letterSpacing: "2px", fontFamily: "monospace", marginBottom: 14 }}>
                {cardNum || "•••• •••• •••• 4242"}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                <span>{cardName || "ELENA SANTOS"}</span>
                <span>{cardExpiry || "08/29"}</span>
              </div>
            </div>

            <input
              type="text"
              placeholder="Número do Cartão"
              value={cardNum}
              onChange={(e) => setCardNum(e.target.value)}
              style={{
                padding: "12px 14px",
                borderRadius: 14,
                background: "#F0EBE3",
                border: "none",
                fontSize: 13,
                outline: "none",
              }}
            />
            <input
              type="text"
              placeholder="Nome Impresso"
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              style={{
                padding: "12px 14px",
                borderRadius: 14,
                background: "#F0EBE3",
                border: "none",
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
                  padding: "12px 14px",
                  borderRadius: 14,
                  background: "#F0EBE3",
                  border: "none",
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
                  padding: "12px 14px",
                  borderRadius: 14,
                  background: "#F0EBE3",
                  border: "none",
                  fontSize: 13,
                  outline: "none",
                }}
              />
            </div>
          </div>
        )}

        {/* Voucher View */}
        {method === "voucher" && (
          <div style={{ paddingLeft: 20, paddingRight: 20 }}>
            <div style={{ background: "white", borderRadius: 20, padding: 18, border: "1px solid rgba(28,28,28,0.06)" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1C", marginBottom: 6 }}>
                Alelo, Sodexo, Ticket ou VR
              </p>
              <p style={{ fontSize: 12, color: "#8B7D6B", marginBottom: 12 }}>
                Insira o número do seu cartão de benefícios:
              </p>
              <input
                type="text"
                placeholder="Número do Cartão de Benefícios"
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: 12,
                  background: "#F0EBE3",
                  border: "none",
                  fontSize: 13,
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* CTA */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          paddingLeft: 20,
          paddingRight: 20,
          paddingBottom: 36,
          paddingTop: 16,
          background: "linear-gradient(to top, #FDFAF4 75%, transparent)",
        }}
      >
        <button
          onClick={onConfirm}
          className="w-full flex items-center justify-center gap-2"
          style={{
            height: 56,
            borderRadius: 20,
            background: "#2DC653",
            color: "white",
            fontSize: 16,
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
            fontFamily: "'Outfit', sans-serif",
            boxShadow: "0 12px 36px rgba(45,198,83,0.32)",
          }}
        >
          <Check size={18} strokeWidth={2.5} />
          <span>Confirmar Pagamento · R${total}</span>
        </button>
      </div>
    </div>
  );
}
