import React from "react";
import { Sparkles, Heart, ShieldCheck, Globe, TreePine, Award } from "lucide-react";

export function DesktopStory() {
  const regions = [
    {
      region: "Amazônia (Acre & Pará)",
      fruit: "Açaí Selvagem & Cupuaçu",
      desc: "Colhido por ribeirinhos em sistemas agroflorestais que mantêm a floresta em pé e geram renda sustentável.",
      color: "#3D1F6B",
    },
    {
      region: "Caatinga & Recôncavo (Bahia)",
      fruit: "Maracujá & Mel Silvestre",
      desc: "Parceria direta com apicultores e agricultores familiares preservando as floradas nativas do semiárido.",
      color: "#FFB800",
    },
    {
      region: "Litoral Cearense",
      fruit: "Coco Fresco & Flor de Sal",
      desc: "Extração diária do leite de coco e flor de sal artesanal sem nenhum aditivo químico.",
      color: "#00B4D8",
    },
    {
      region: "Interior Paulista & Mata Atlântica",
      fruit: "Goiaba Cascão & Pimenta-Rosa",
      desc: "Frutas cultivadas em pomares biodinâmicos de agricultura regenerativa.",
      color: "#E91E8C",
    },
  ];

  return (
    <section
      style={{
        padding: "80px 28px 100px",
        background: "linear-gradient(180deg, #F5EFE6 0%, #FDFAF4 100%)",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Top Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "white",
              padding: "6px 16px",
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 700,
              color: "#E91E8C",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: 16,
              boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
            }}
          >
            <TreePine size={14} />
            <span>Do Fruto à Colher</span>
          </div>

          <h2
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 48,
              fontWeight: 800,
              color: "#1C1C1C",
              lineHeight: 1.08,
              letterSpacing: "-2px",
              maxWidth: 800,
              margin: "0 auto 18px",
            }}
          >
            A celebração da biodiversidade brasileira em cada colherada.
          </h2>

          <p
            style={{
              fontSize: 17,
              color: "#5A524A",
              maxWidth: 680,
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            A MIMO nasceu da paixão por redescobrir as frutas esquecidas e os sabores mais autênticos do Brasil, transformados em gelatos contemporâneos de altíssima gastronomia.
          </p>
        </div>

        {/* 3 Pillars */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 28,
            marginBottom: 64,
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: 28,
              padding: 32,
              boxShadow: "0 12px 36px rgba(0,0,0,0.04)",
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 16,
                background: "#E91E8C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 20,
              }}
            >
              <Heart size={24} color="white" />
            </div>
            <h3
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: "#1C1C1C",
                marginBottom: 10,
              }}
            >
              100% Puro & Sem Atalhos
            </h3>
            <p style={{ fontSize: 14, color: "#5A524A", lineHeight: 1.6 }}>
              Não usamos pastas saborizantes, corantes sintéticos ou bases industriais. A cor e o sabor vêm exclusivamente da fruta fresca madura.
            </p>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: 28,
              padding: 32,
              boxShadow: "0 12px 36px rgba(0,0,0,0.04)",
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 16,
                background: "#2DC653",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 20,
              }}
            >
              <Globe size={24} color="white" />
            </div>
            <h3
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: "#1C1C1C",
                marginBottom: 10,
              }}
            >
              Comércio Justo & Origem
            </h3>
            <p style={{ fontSize: 14, color: "#5A524A", lineHeight: 1.6 }}>
              Compramos diretamente de cooperativas agroflorestais do Pará, Bahia e Ceará, garantindo valor justo aos produtores e rastreabilidade total.
            </p>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: 28,
              padding: 32,
              boxShadow: "0 12px 36px rgba(0,0,0,0.04)",
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 16,
                background: "#FFB800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 20,
              }}
            >
              <Award size={24} color="#1C1C1C" />
            </div>
            <h3
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: "#1C1C1C",
                marginBottom: 10,
              }}
            >
              Batido Diariamente a -18°C
            </h3>
            <p style={{ fontSize: 14, color: "#5A524A", lineHeight: 1.6 }}>
              Nossos mestres gelatieres produzem lotes frescos todos os dias na cozinha central em Pinheiros, assegurando textura aveludada incomparável.
            </p>
          </div>
        </div>

        {/* Regional Origins Grid */}
        <div
          style={{
            background: "#1C1C1C",
            borderRadius: 36,
            padding: 48,
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ maxWidth: 640, marginBottom: 36 }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "2px", color: "#FFB800", textTransform: "uppercase" }}>
              Mapa de Ingredientes Nativos
            </span>
            <h3
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 32,
                fontWeight: 800,
                color: "white",
                marginTop: 6,
              }}
            >
              De onde vem cada ingrediente da MIMO?
            </h3>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 24,
            }}
          >
            {regions.map((r, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: 20,
                  padding: 22,
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 5, background: r.color }} />
                  <span style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.6)", textTransform: "uppercase" }}>
                    {r.region}
                  </span>
                </div>
                <h4
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: 20,
                    fontWeight: 800,
                    color: "white",
                    marginBottom: 6,
                  }}
                >
                  {r.fruit}
                </h4>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.5 }}>
                  {r.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
