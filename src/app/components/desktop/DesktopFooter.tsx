import React, { useState } from "react";
import { MapPin, Clock, Phone, Mail, Instagram, ArrowRight, Heart } from "lucide-react";
import { toast } from "sonner";

export function DesktopFooter() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success("Obrigado por se inscrever no Clube MIMO!", {
        description: "Você receberá lançamentos sazonais e convites para degustações.",
      });
      setEmail("");
    }
  };

  return (
    <footer
      style={{
        background: "#1C1C1C",
        color: "white",
        padding: "72px 28px 40px",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 1fr 1fr 1.2fr",
            gap: 48,
            marginBottom: 56,
          }}
        >
          {/* Col 1: Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  background: "#E91E8C",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="26" height="26" viewBox="0 0 44 44" fill="none">
                  <path d="M12 30 Q22 19 32 30 L28 42 Q22 47 16 42Z" fill="white" />
                  <circle cx="22" cy="21" r="9" fill="white" opacity="0.95" />
                  <circle cx="16" cy="25" r="5.5" fill="white" opacity="0.72" />
                  <circle cx="28" cy="25" r="5.5" fill="white" opacity="0.72" />
                  <circle cx="22" cy="14" r="4" fill="white" opacity="0.55" />
                </svg>
              </div>
              <span
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: 28,
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "-1px",
                }}
              >
                MIMO
              </span>
            </div>

            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.6, marginBottom: 20 }}>
              Sorveteria artesanal contemporânea que homenageia os biomas e frutos nativos do Brasil.
            </p>

            <div style={{ display: "flex", gap: 10 }}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  background: "rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  textDecoration: "none",
                }}
              >
                <Instagram size={17} />
              </a>
              <a
                href="mailto:contato@mimosorvetes.com.br"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  background: "rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  textDecoration: "none",
                }}
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          {/* Col 2: Boutiques */}
          <div>
            <h4
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                color: "white",
                marginBottom: 16,
              }}
            >
              Nossas Boutiques
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <p style={{ fontSize: 14, fontWeight: 700, color: "#E91E8C" }}>Pinheiros (Flagship)</p>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>
                  Rua dos Pinheiros, 1204 - SP
                </p>
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 700, color: "#FFB800" }}>Jardins</p>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>
                  Rua Oscar Freire, 812 - SP
                </p>
              </div>
            </div>
          </div>

          {/* Col 3: Hours & Service */}
          <div>
            <h4
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                color: "white",
                marginBottom: 16,
              }}
            >
              Horários & Contato
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Clock size={14} color="#2DC653" />
                <span>Seg a Dom: 10h00 às 21h00</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Phone size={14} color="#00B4D8" />
                <span>(11) 98765-4321 (WhatsApp)</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MapPin size={14} color="#E91E8C" />
                <span>Entrega em toda a Grande SP</span>
              </div>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                color: "white",
                marginBottom: 12,
              }}
            >
              Clube MIMO
            </h4>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginBottom: 14, lineHeight: 1.5 }}>
              Receba em primeira mão convites para novos sabores e promoções sazonais.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: "flex", gap: 8 }}>
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  flex: 1,
                  padding: "10px 14px",
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "white",
                  fontSize: 13,
                  outline: "none",
                }}
              />
              <button
                type="submit"
                style={{
                  padding: "10px 16px",
                  borderRadius: 14,
                  background: "#E91E8C",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright */}
        <div
          style={{
            paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,0.1)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 12,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          <p>© 2026 MIMO Sorveteria Artesanal. Todos os direitos reservados.</p>
          <p style={{ display: "flex", alignItems: "center", gap: 4 }}>
            Feito com <Heart size={12} fill="#E91E8C" color="#E91E8C" /> para os amantes de gelato
          </p>
        </div>
      </div>
    </footer>
  );
}
