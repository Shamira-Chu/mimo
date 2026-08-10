import React, { useState } from "react";
import { X, MapPin, Check } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../../context/AppContext";

export function AddressModal() {
  const { profile, setProfile, isAddressModalOpen, setIsAddressModalOpen } = useApp();
  const [street, setStreet] = useState(profile.street);
  const [complement, setComplement] = useState(profile.complement);
  const [neighborhood, setNeighborhood] = useState(profile.neighborhood);
  const [city, setCity] = useState(profile.city);

  if (!isAddressModalOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile((prev) => ({
      ...prev,
      street,
      complement,
      neighborhood,
      city,
    }));
    setIsAddressModalOpen(false);
    toast.success("Endereço atualizado!", {
      description: `Entregas para ${neighborhood}, ${city}.`,
    });
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 800,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(10, 10, 10, 0.65)",
        backdropFilter: "blur(6px)",
        padding: 20,
        fontFamily: "'Outfit', sans-serif",
      }}
      onClick={() => setIsAddressModalOpen(false)}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 460,
          background: "#FDFAF4",
          borderRadius: 30,
          padding: 28,
          boxShadow: "0 24px 60px rgba(0,0,0,0.3)",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setIsAddressModalOpen(false)}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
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

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              background: "#FFB800",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MapPin size={20} color="white" />
          </div>
          <div>
            <h3
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: "#1C1C1C",
              }}
            >
              Endereço de Entrega
            </h3>
            <p style={{ fontSize: 12, color: "#8B7D6B" }}>
              Calcule o tempo de entrega e opções de entrega
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <label style={{ fontSize: 11, fontWeight: 700, color: "#8B7D6B", textTransform: "uppercase" }}>
              Rua e Número
            </label>
            <input
              type="text"
              required
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: 14,
                background: "white",
                border: "1px solid rgba(28,28,28,0.1)",
                fontSize: 13,
                outline: "none",
                marginTop: 4,
                boxSizing: "border-box",
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: 11, fontWeight: 700, color: "#8B7D6B", textTransform: "uppercase" }}>
              Complemento (Opcional)
            </label>
            <input
              type="text"
              placeholder="Apto, Bloco, etc."
              value={complement}
              onChange={(e) => setComplement(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: 14,
                background: "white",
                border: "1px solid rgba(28,28,28,0.1)",
                fontSize: 13,
                outline: "none",
                marginTop: 4,
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, color: "#8B7D6B", textTransform: "uppercase" }}>
                Bairro
              </label>
              <input
                type="text"
                required
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: 14,
                  background: "white",
                  border: "1px solid rgba(28,28,28,0.1)",
                  fontSize: 13,
                  outline: "none",
                  marginTop: 4,
                  boxSizing: "border-box",
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, color: "#8B7D6B", textTransform: "uppercase" }}>
                Cidade
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: 14,
                  background: "white",
                  border: "1px solid rgba(28,28,28,0.1)",
                  fontSize: 13,
                  outline: "none",
                  marginTop: 4,
                  boxSizing: "border-box",
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              height: 48,
              borderRadius: 16,
              background: "#1C1C1C",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              marginTop: 10,
            }}
          >
            <Check size={16} />
            <span>Salvar Endereço</span>
          </button>
        </form>
      </div>
    </div>
  );
}
