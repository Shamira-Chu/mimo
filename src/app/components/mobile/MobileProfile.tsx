import React, { useState } from "react";
import { ArrowLeft, PenLine, Star, CreditCard, Plus, Package, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Order, UserProfile, Flavor } from "../../data/types";
import { FLAVORS, ILLUSTRATIONS } from "../../data/flavors";

export function MobileProfile({
  profile,
  onSave,
  orderHistory,
  onBack,
}: {
  profile: UserProfile;
  onSave: (p: UserProfile) => void;
  orderHistory: Order[];
  onBack: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [local, setLocal] = useState<UserProfile>(profile);

  const initials =
    profile.name
      .split(" ")
      .slice(0, 2)
      .map((n) => n[0])
      .join("")
      .toUpperCase() || "?";

  const handleSave = () => {
    onSave(local);
    setEditing(false);
    toast.success("Perfil atualizado!");
  };

  const handleCancel = () => {
    setLocal(profile);
    setEditing(false);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "#F0EBE3",
    border: "none",
    outline: "none",
    borderRadius: 12,
    padding: "13px 16px",
    fontSize: 14,
    color: "#1C1C1C",
    fontFamily: "'Outfit', sans-serif",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 11,
    fontWeight: 600,
    color: "#8B7D6B",
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    marginBottom: 5,
  };

  const sectionTitle = (label: string) => (
    <p
      style={{
        fontFamily: "'Bricolage Grotesque', sans-serif",
        fontSize: 16,
        fontWeight: 700,
        color: "#1C1C1C",
        marginBottom: 12,
      }}
    >
      {label}
    </p>
  );

  const formatDate = (d: any) => {
    const dateObj = typeof d === "string" ? new Date(d) : d;
    return dateObj instanceof Date && !isNaN(dateObj.getTime())
      ? dateObj.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })
      : "";
  };

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: "#FDFAF4", fontFamily: "'Outfit', sans-serif" }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 flex-shrink-0"
        style={{ paddingLeft: 20, paddingRight: 20, paddingTop: 56, paddingBottom: 12 }}
      >
        <button
          onClick={onBack}
          className="flex items-center justify-center"
          style={{ width: 40, height: 40, borderRadius: 20, background: "#F0EBE3", border: "none", cursor: "pointer" }}
        >
          <ArrowLeft size={18} color="#1C1C1C" />
        </button>
        <h1
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: 24,
            fontWeight: 800,
            color: "#1C1C1C",
            flex: 1,
          }}
        >
          Meu Perfil
        </h1>
        {editing ? (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              style={{
                height: 36,
                paddingLeft: 14,
                paddingRight: 14,
                borderRadius: 18,
                background: "#F0EBE3",
                color: "#8B7D6B",
                fontSize: 13,
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              style={{
                height: 36,
                paddingLeft: 14,
                paddingRight: 14,
                borderRadius: 18,
                background: "#2DC653",
                color: "white",
                fontSize: 13,
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Salvar
            </button>
          </div>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-1.5"
            style={{
              height: 36,
              paddingLeft: 14,
              paddingRight: 14,
              borderRadius: 18,
              background: "#1C1C1C",
              color: "white",
              fontSize: 13,
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            <PenLine size={13} />
            Editar
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none", paddingBottom: 40 }}>
        {/* Avatar hero */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 12,
            paddingBottom: 24,
            gap: 8,
          }}
        >
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 42,
              background: "#E91E8C",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 32,
              fontWeight: 800,
              color: "white",
              boxShadow: "0 12px 36px rgba(233,30,140,0.3)",
            }}
          >
            {initials}
          </div>
          <p
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 20,
              fontWeight: 700,
              color: "#1C1C1C",
            }}
          >
            {profile.name || "Seu Nome"}
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: "#F0EBE3",
              borderRadius: 20,
              paddingLeft: 12,
              paddingRight: 12,
              paddingTop: 5,
              paddingBottom: 5,
            }}
          >
            <Star size={11} fill="#FFB800" stroke="#FFB800" />
            <span style={{ fontSize: 12, color: "#8B7D6B", fontWeight: 500 }}>Membro desde Ago 2026</span>
          </div>
        </div>

        {/* Personal data */}
        <div style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 20 }}>
          <div
            style={{
              background: "white",
              borderRadius: 24,
              padding: 20,
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            {sectionTitle("Dados pessoais")}
            <div>
              <p style={labelStyle}>Nome completo</p>
              {editing ? (
                <input
                  type="text"
                  value={local.name}
                  onChange={(e) => setLocal({ ...local, name: e.target.value })}
                  style={inputStyle}
                />
              ) : (
                <p style={{ fontSize: 15, color: "#1C1C1C", fontWeight: 500 }}>{profile.name}</p>
              )}
            </div>
          </div>
        </div>

        {/* Address */}
        <div style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 20 }}>
          <div
            style={{
              background: "white",
              borderRadius: 24,
              padding: 20,
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            {sectionTitle("Endereço de entrega")}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <p style={labelStyle}>Rua e número</p>
                {editing ? (
                  <input
                    type="text"
                    value={local.street}
                    onChange={(e) => setLocal({ ...local, street: e.target.value })}
                    style={inputStyle}
                  />
                ) : (
                  <p style={{ fontSize: 15, color: "#1C1C1C", fontWeight: 500 }}>{profile.street}</p>
                )}
              </div>
              <div>
                <p style={labelStyle}>Complemento</p>
                {editing ? (
                  <input
                    type="text"
                    value={local.complement}
                    placeholder="Apto, bloco..."
                    onChange={(e) => setLocal({ ...local, complement: e.target.value })}
                    style={inputStyle}
                  />
                ) : (
                  <p style={{ fontSize: 15, color: profile.complement ? "#1C1C1C" : "#C4BAB0", fontWeight: 500 }}>
                    {profile.complement || "—"}
                  </p>
                )}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <p style={labelStyle}>Bairro</p>
                  {editing ? (
                    <input
                      type="text"
                      value={local.neighborhood}
                      onChange={(e) => setLocal({ ...local, neighborhood: e.target.value })}
                      style={inputStyle}
                    />
                  ) : (
                    <p style={{ fontSize: 15, color: "#1C1C1C", fontWeight: 500 }}>{profile.neighborhood}</p>
                  )}
                </div>
                <div>
                  <p style={labelStyle}>Cidade</p>
                  {editing ? (
                    <input
                      type="text"
                      value={local.city}
                      onChange={(e) => setLocal({ ...local, city: e.target.value })}
                      style={inputStyle}
                    />
                  ) : (
                    <p style={{ fontSize: 15, color: "#1C1C1C", fontWeight: 500 }}>{profile.city}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order history */}
        <div style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 20 }}>
          <div
            style={{
              background: "white",
              borderRadius: 24,
              padding: 20,
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            {sectionTitle(`Histórico de pedidos (${orderHistory.length})`)}
            {orderHistory.length === 0 ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  padding: "24px 0",
                }}
              >
                <Package size={28} color="#D4CAC0" />
                <p style={{ fontSize: 13, color: "#C4BAB0" }}>Nenhum pedido ainda</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {orderHistory.map((order) => {
                  const itemFlavors = order.items
                    .slice(0, 3)
                    .map((i) => FLAVORS.find((f) => f.id === i.flavorId))
                    .filter(Boolean) as Flavor[];
                  const totalQty = order.items.reduce((a, i) => a + i.qty, 0);
                  return (
                    <div
                      key={order.id}
                      style={{
                        background: "#F0EBE3",
                        borderRadius: 18,
                        padding: 14,
                      }}
                    >
                      <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
                        <div>
                          <p style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1C" }}>#{order.id}</p>
                          <p style={{ fontSize: 11, color: "#8B7D6B", marginTop: 1 }}>{formatDate(order.date)}</p>
                        </div>
                        <span
                          style={{
                            paddingLeft: 10,
                            paddingRight: 10,
                            paddingTop: 4,
                            paddingBottom: 4,
                            borderRadius: 20,
                            fontSize: 11,
                            fontWeight: 700,
                            background: order.status === "entregue" ? "#DCFCE7" : "#FFF8E1",
                            color: order.status === "entregue" ? "#16A34A" : "#D97706",
                          }}
                        >
                          {order.status === "entregue" ? "✓ Entregue" : "⏱ Em andamento"}
                        </span>
                      </div>
                      <div className="flex gap-2" style={{ marginBottom: 10 }}>
                        {itemFlavors.map((f, i) => {
                          const Ill = ILLUSTRATIONS[f.id];
                          return (
                            <div
                              key={i}
                              style={{
                                width: 44,
                                height: 44,
                                borderRadius: 12,
                                background: f.color,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <Ill size={32} />
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex items-center justify-between">
                        <p style={{ fontSize: 12, color: "#8B7D6B" }}>{totalQty} {totalQty === 1 ? "item" : "itens"}</p>
                        <p
                          style={{
                            fontFamily: "'Bricolage Grotesque', sans-serif",
                            fontSize: 16,
                            fontWeight: 800,
                            color: "#1C1C1C",
                          }}
                        >
                          R$ {order.total}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Logout */}
        <div style={{ paddingLeft: 20, paddingRight: 20 }}>
          <button
            onClick={() => {
              toast("Sessão encerrada. Até logo!");
              onBack();
            }}
            className="w-full flex items-center justify-center gap-2"
            style={{
              height: 48,
              borderRadius: 18,
              background: "#F0EBE3",
              color: "#8B7D6B",
              fontSize: 14,
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            <RotateCcw size={14} />
            <span>Sair da conta</span>
          </button>
        </div>
      </div>
    </div>
  );
}
