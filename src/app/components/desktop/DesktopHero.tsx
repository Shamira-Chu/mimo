import React, { useState, useEffect } from "react";
import { ArrowRight, Star, Sparkles, ShieldCheck, Heart, Plus } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { ILLUSTRATIONS } from "../../data/flavors";

export function DesktopHero() {
  const { flavors, addToCart, setSelectedFlavor, setIsFlavorModalOpen } = useApp();
  const [featuredIndex, setFeaturedIndex] = useState(0);

  // Auto rotate showcase every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % flavors.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [flavors.length]);

  const featured = flavors[featuredIndex];
  const FeaturedIllustration = ILLUSTRATIONS[featured.id];

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(180deg, var(--background) 0%, var(--muted) 100%)",
        padding: "48px 28px 72px",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      {/* Abstract background organic blobs */}
      <svg
        className="absolute top-0 right-0 pointer-events-none"
        width="550"
        height="550"
        viewBox="0 0 550 550"
        fill="none"
        style={{ opacity: 0.12, transform: "translate(15%, -15%)" }}
      >
        <path
          d="M275 20 C420 30 530 140 520 290 C510 440 400 530 250 520 C100 510 20 400 30 250 C40 100 130 10 275 20Z"
          fill="#E91E8C"
        />
      </svg>
      <svg
        className="absolute bottom-0 left-0 pointer-events-none"
        width="480"
        height="480"
        viewBox="0 0 480 480"
        fill="none"
        style={{ opacity: 0.12, transform: "translate(-20%, 20%)" }}
      >
        <path
          d="M240 20 C380 20 470 120 460 260 C450 400 350 470 210 460 C70 450 10 350 20 210 C30 70 100 20 240 20Z"
          fill="#FFB800"
        />
      </svg>

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: 48,
          alignItems: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left: Headline & Pitch */}
        <div>
          {/* Tagline Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "var(--card)",
              padding: "6px 14px",
              borderRadius: 20,
              boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
              marginBottom: 20,
              border: "1px solid var(--border)",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                background: "#E91E8C",
              }}
            />
            <span style={{ fontSize: 13, fontWeight: 700, color: "var(--foreground)" }}>
              Sorveteria Artesanal Brasileira
            </span>
            <span style={{ fontSize: 12, color: "var(--muted-foreground)" }}>· Feito diariamente em SP</span>
          </div>

          {/* Main Title */}
          <h1
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 56,
              fontWeight: 800,
              color: "var(--foreground)",
              lineHeight: 1.06,
              letterSpacing: "-2px",
              marginBottom: 20,
            }}
          >
            Sabores puros que{" "}
            <span
              style={{
                color: "#E91E8C",
                position: "relative",
                display: "inline-block",
              }}
            >
              nascem da terra
            </span>
            , feitos para o agora.
          </h1>

          {/* Description */}
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              color: "var(--muted-foreground)",
              maxWidth: 580,
              marginBottom: 32,
            }}
          >
            Gelatos de alta gastronomia com frutas raras colhidas em biomas brasileiros preservados.
            Sem xaropes, sem conservantes — apenas a intensidade natural do Maracujá da Caatinga, Açaí puro do Juruá e Baunilha do Cerrado.
          </p>

          {/* Action CTAs */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
            <a
              href="#cardapio"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "16px 32px",
                borderRadius: 24,
                background: "var(--foreground)",
                color: "var(--background)",
                textDecoration: "none",
                fontSize: 16,
                fontWeight: 700,
                boxShadow: "0 12px 32px rgba(28,28,28,0.25)",
                transition: "transform 0.15s ease",
              }}
            >
              <span>Ver Cardápio Completo</span>
              <ArrowRight size={18} />
            </a>

            <button
              onClick={() => {
                setSelectedFlavor(featured);
                setIsFlavorModalOpen(true);
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "16px 26px",
                borderRadius: 24,
                background: "var(--card)",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
              }}
            >
              <Sparkles size={16} color="#FFB800" />
              <span>Ver Destaque do Dia</span>
            </button>
          </div>

          {/* Trust badges row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 16,
              paddingTop: 24,
              borderTop: "1px solid var(--border)",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <Star size={16} fill="#FFB800" stroke="#FFB800" />
                <span style={{ fontSize: 15, fontWeight: 800, color: "var(--foreground)" }}>4.9 / 5.0</span>
              </div>
              <p style={{ fontSize: 12, color: "var(--muted-foreground)" }}>+1.500 clientes apaixonados</p>
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <span style={{ fontSize: 16 }}>🌿</span>
                <span style={{ fontSize: 15, fontWeight: 800, color: "var(--foreground)" }}>100% Artesanal</span>
              </div>
              <p style={{ fontSize: 12, color: "var(--muted-foreground)" }}>Zero corantes ou químicos</p>
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <span style={{ fontSize: 16 }}>🛵</span>
                <span style={{ fontSize: 15, fontWeight: 800, color: "var(--foreground)" }}>~25 min em SP</span>
              </div>
              <p style={{ fontSize: 12, color: "var(--muted-foreground)" }}>Embalagem térmica ultra-fria</p>
            </div>
          </div>
        </div>

        {/* Right: Interactive Featured Showcase Card */}
        <div style={{ position: "relative" }}>
          {/* Card Container */}
          <div
            className="featured-showcase-card"
            style={{
              background: featured.color,
              borderRadius: 36,
              padding: 36,
              boxShadow: "0 24px 60px rgba(0,0,0,0.16)",
              position: "relative",
              overflow: "hidden",
              transition: "background 0.5s ease",
            }}
          >
            {/* Top row of card */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 2 }}>
              <span
                style={{
                  background: featured.dark ? "rgba(28,28,28,0.16)" : "rgba(255,255,255,0.3)",
                  color: featured.dark ? "#1C1C1C" : "white",
                  padding: "6px 14px",
                  borderRadius: 20,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                {featured.badge || "Sabor em Destaque"}
              </span>

              <div
                style={{
                  background: featured.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.25)",
                  padding: "4px 10px",
                  borderRadius: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  color: featured.dark ? "#1C1C1C" : "white",
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                <Star size={13} fill="#FFB800" stroke="#FFB800" />
                <span>{featured.rating}</span>
              </div>
            </div>

            {/* Huge Center Illustration */}
            <div
              onClick={() => {
                setSelectedFlavor(featured);
                setIsFlavorModalOpen(true);
              }}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "24px 0",
                cursor: "pointer",
                transform: "scale(1.15)",
                transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <FeaturedIllustration size={190} />
            </div>

            {/* Bottom info */}
            <div style={{ position: "relative", zIndex: 2 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 12 }}>
                <div>
                  <h3
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      fontSize: 30,
                      fontWeight: 800,
                      color: featured.dark ? "#1C1C1C" : "white",
                      lineHeight: 1.1,
                      marginBottom: 4,
                    }}
                  >
                    {featured.name}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: featured.dark ? "rgba(28,28,28,0.7)" : "rgba(255,255,255,0.8)",
                    }}
                  >
                    📍 {featured.origin} ({featured.originRegion})
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      fontSize: 32,
                      fontWeight: 800,
                      color: featured.dark ? "#1C1C1C" : "white",
                      display: "block",
                      lineHeight: 1,
                    }}
                  >
                    R${featured.price}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: featured.dark ? "rgba(28,28,28,0.6)" : "rgba(255,255,255,0.7)",
                    }}
                  >
                    copinho 120g
                  </span>
                </div>
              </div>

              {/* Quick Actions */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 10 }}>
                <button
                  onClick={() => addToCart(featured.id)}
                  style={{
                    height: 48,
                    borderRadius: 16,
                    background: featured.dark ? "#1C1C1C" : "white",
                    color: featured.dark ? "white" : "#1C1C1C",
                    border: "none",
                    cursor: "pointer",
                    fontSize: 14,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                  }}
                >
                  <Plus size={16} strokeWidth={2.5} />
                  <span>Adicionar ao Carrinho</span>
                </button>

                <button
                  onClick={() => {
                    setSelectedFlavor(featured);
                    setIsFlavorModalOpen(true);
                  }}
                  style={{
                    height: 48,
                    padding: "0 18px",
                    borderRadius: 16,
                    background: featured.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.25)",
                    color: featured.dark ? "#1C1C1C" : "white",
                    border: "none",
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Detalhes
                </button>
              </div>
            </div>
          </div>

          {/* Carousel thumbnails selector */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 8,
              marginTop: 16,
            }}
          >
            {flavors.map((f, idx) => (
              <button
                key={f.id}
                onClick={() => setFeaturedIndex(idx)}
                style={{
                  width: idx === featuredIndex ? 36 : 10,
                  height: 10,
                  borderRadius: 5,
                  background: idx === featuredIndex ? "#E91E8C" : "#D4CAC0",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
