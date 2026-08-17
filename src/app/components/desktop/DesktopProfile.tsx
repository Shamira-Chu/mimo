import React, { useState } from "react";
import {
  User,
  MapPin,
  CreditCard,
  Package,
  RotateCcw,
  Check,
  PenLine,
  ArrowLeft,
  Star,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../../context/AppContext";
import { UserProfile } from "../../data/types";
import { ILLUSTRATIONS, PORTION_OPTIONS } from "../../data/flavors";

export function DesktopProfile() {
  const { profile, setProfile, orderHistory, reorder, flavors, setActiveScreen } = useApp();

  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>(profile);

  const handleSave = () => {
    setProfile(formData);
    setEditing(false);
    toast.success("Perfil e endereço atualizados com sucesso!");
  };

  const handleCancel = () => {
    setFormData(profile);
    setEditing(false);
  };

  const initials = profile.name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "M";

  return (
    <div
      style={{
        padding: "48px 28px 96px",
        maxWidth: 1280,
        margin: "0 auto",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button
            onClick={() => setActiveScreen("home")}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              background: "#F0EBE3",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ArrowLeft size={20} color="#1C1C1C" />
          </button>
          <div>
            <h1
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 34,
                fontWeight: 800,
                color: "#1C1C1C",
                lineHeight: 1.1,
              }}
            >
              Minha Conta & Pedidos
            </h1>
            <p style={{ fontSize: 13, color: "#8B7D6B", marginTop: 2 }}>
              Gerencie seus dados pessoais, endereços e acompanhe seus pedidos anteriores.
            </p>
          </div>
        </div>

        {editing ? (
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={handleCancel}
              style={{
                padding: "10px 18px",
                borderRadius: 18,
                background: "#F0EBE3",
                color: "#1C1C1C",
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              style={{
                padding: "10px 22px",
                borderRadius: 18,
                background: "#2DC653",
                color: "white",
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Check size={16} />
              <span>Salvar Alterações</span>
            </button>
          </div>
        ) : (
          <button
            onClick={() => setEditing(true)}
            style={{
              padding: "10px 20px",
              borderRadius: 18,
              background: "#1C1C1C",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <PenLine size={14} />
            <span>Editar Perfil</span>
          </button>
        )}
      </div>

      {/* Grid Layout: Left Profile & Address, Right Orders */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "400px 1fr",
          gap: 32,
          alignItems: "start",
        }}
      >
        {/* Left Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* User Badge Card */}
          <div
            style={{
              background: "white",
              borderRadius: 28,
              padding: 28,
              textAlign: "center",
              boxShadow: "0 12px 36px rgba(0,0,0,0.05)",
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                background: "#E91E8C",
                color: "white",
                fontSize: 28,
                fontWeight: 800,
                fontFamily: "'Bricolage Grotesque', sans-serif",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                boxShadow: "0 12px 32px rgba(233,30,140,0.3)",
              }}
            >
              {initials}
            </div>

            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: "#1C1C1C",
                marginBottom: 4,
              }}
            >
              {profile.name}
            </h2>
            <p style={{ fontSize: 13, color: "#8B7D6B", marginBottom: 12 }}>
              {profile.email || "elena.santos@email.com"}
            </p>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "#F5EFE6",
                padding: "6px 14px",
                borderRadius: 16,
              }}
            >
              <Star size={13} fill="#FFB800" stroke="#FFB800" />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#1C1C1C" }}>
                Cliente VIP · Membro desde 2026
              </span>
            </div>
          </div>

          {/* Delivery Address & Details */}
          <div
            style={{
              background: "white",
              borderRadius: 28,
              padding: 24,
              boxShadow: "0 12px 36px rgba(0,0,0,0.05)",
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            <h3
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 16,
                fontWeight: 800,
                color: "#1C1C1C",
                marginBottom: 16,
              }}
            >
              Endereço Principal
            </h3>

            {editing ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: "#8B7D6B", textTransform: "uppercase" }}>Nome Completo</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 12, background: "#F0EBE3", border: "none", marginTop: 4, boxSizing: "border-box" }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: "#8B7D6B", textTransform: "uppercase" }}>Rua e Número</label>
                  <input
                    type="text"
                    value={formData.street}
                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 12, background: "#F0EBE3", border: "none", marginTop: 4, boxSizing: "border-box" }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 700, color: "#8B7D6B", textTransform: "uppercase" }}>Complemento</label>
                  <input
                    type="text"
                    value={formData.complement}
                    onChange={(e) => setFormData({ ...formData, complement: e.target.value })}
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 12, background: "#F0EBE3", border: "none", marginTop: 4, boxSizing: "border-box" }}
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: "#8B7D6B", textTransform: "uppercase" }}>Bairro</label>
                    <input
                      type="text"
                      value={formData.neighborhood}
                      onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                      style={{ width: "100%", padding: "10px 12px", borderRadius: 12, background: "#F0EBE3", border: "none", marginTop: 4, boxSizing: "border-box" }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: "#8B7D6B", textTransform: "uppercase" }}>Cidade</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      style={{ width: "100%", padding: "10px 12px", borderRadius: 12, background: "#F0EBE3", border: "none", marginTop: 4, boxSizing: "border-box" }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    background: "#F5EFE6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  <MapPin size={18} color="#E91E8C" />
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1C" }}>
                    {profile.street}{profile.complement ? `, ${profile.complement}` : ""}
                  </p>
                  <p style={{ fontSize: 13, color: "#8B7D6B", marginTop: 2 }}>
                    {profile.neighborhood} · {profile.city}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Saved Card */}
          <div
            style={{
              background: "white",
              borderRadius: 28,
              padding: 24,
              boxShadow: "0 12px 36px rgba(0,0,0,0.05)",
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            <h3
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 16,
                fontWeight: 800,
                color: "#1C1C1C",
                marginBottom: 14,
              }}
            >
              Cartão Salvo
            </h3>

            <div
              style={{
                background: "linear-gradient(135deg, #1C1C1C 0%, #3D1F6B 100%)",
                borderRadius: 18,
                padding: 16,
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <CreditCard size={22} color="#FFF" />
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700 }}>Visa •••• 4242</p>
                  <p style={{ fontSize: 11, opacity: 0.7 }}>Expira em 08/29</p>
                </div>
              </div>
              <span style={{ fontSize: 11, background: "#2DC653", color: "white", padding: "3px 8px", borderRadius: 10, fontWeight: 700 }}>
                Padrão
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Order History */}
        <div
          style={{
            background: "white",
            borderRadius: 32,
            padding: 32,
            boxShadow: "0 12px 36px rgba(0,0,0,0.05)",
            border: "1px solid rgba(28,28,28,0.06)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: "#1C1C1C",
              }}
            >
              Histórico de Pedidos ({orderHistory.length})
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {orderHistory.map((order) => {
              const dateObj = typeof order.date === "string" ? new Date(order.date) : order.date;
              const dateStr = dateObj instanceof Date && !isNaN(dateObj.getTime())
                ? dateObj.toLocaleDateString("pt-BR", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                : "";

              return (
                <div
                  key={order.id}
                  style={{
                    background: "#F5EFE6",
                    borderRadius: 24,
                    padding: 20,
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  {/* Order header */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <span
                        style={{
                          fontFamily: "'Bricolage Grotesque', sans-serif",
                          fontSize: 16,
                          fontWeight: 800,
                          color: "#1C1C1C",
                        }}
                      >
                        #{order.id}
                      </span>
                      <span style={{ fontSize: 13, color: "#8B7D6B", marginLeft: 10 }}>
                        {dateStr}
                      </span>
                    </div>

                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        padding: "4px 12px",
                        borderRadius: 14,
                        background: order.status === "entregue" ? "#DCFCE7" : "#FFF8E1",
                        color: order.status === "entregue" ? "#16A34A" : "#D97706",
                      }}
                    >
                      {order.status === "entregue" ? "✓ Entregue" : "⏱ Em Andamento"}
                    </span>
                  </div>

                  {/* Items preview row */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {order.items.map((item, idx) => {
                      const f = flavors.find((flavor) => flavor.id === item.flavorId);
                      if (!f) return null;
                      const Ill = ILLUSTRATIONS[f.id];
                      return (
                        <div
                          key={idx}
                          title={`${item.qty}x ${f.name}`}
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: 14,
                            background: f.color,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Ill size={34} />
                        </div>
                      );
                    })}
                    <div style={{ marginLeft: 6 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: "#1C1C1C" }}>
                        {order.items.map((i) => {
                          const f = flavors.find((fl) => fl.id === i.flavorId);
                          return f ? `${i.qty}x ${f.name}` : "";
                        }).join(", ")}
                      </p>
                      <p style={{ fontSize: 12, color: "#8B7D6B" }}>
                        {order.items.reduce((a, b) => a + b.qty, 0)} itens no total
                      </p>
                    </div>
                  </div>

                  {/* Order Footer & Action */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingTop: 12,
                      borderTop: "1px solid rgba(28,28,28,0.08)",
                    }}
                  >
                    <div>
                      <span style={{ fontSize: 12, color: "#8B7D6B" }}>Valor Total: </span>
                      <span
                        style={{
                          fontFamily: "'Bricolage Grotesque', sans-serif",
                          fontSize: 18,
                          fontWeight: 800,
                          color: "#1C1C1C",
                        }}
                      >
                        R$ {order.total}
                      </span>
                    </div>

                    <button
                      onClick={() => reorder(order.id)}
                      style={{
                        padding: "8px 16px",
                        borderRadius: 14,
                        background: "#1C1C1C",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                      }}
                    >
                      <RotateCcw size={13} />
                      <span>Repetir Pedido</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
