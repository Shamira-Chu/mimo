import React, { useState, useEffect, useRef } from "react";
import {
  Clock,
  Check,
  Bike,
  Home,
  Package,
  Phone,
  MessageCircle,
  Star,
  MapPin,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../../context/AppContext";
import { ILLUSTRATIONS, PORTION_OPTIONS } from "../../data/flavors";

const PATH_D =
  "M 28 185 C 70 185 105 155 145 135 C 185 115 235 108 285 78 C 310 63 325 52 348 42";

function WideMapIllustration({ progress }: { progress: number }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dotPos, setDotPos] = useState({ x: 145, y: 135 });

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const path = svg.querySelector("path.route") as SVGPathElement | null;
    if (!path) return;
    const len = path.getTotalLength();
    const pt = path.getPointAtLength(len * progress);
    setDotPos({ x: pt.x, y: pt.y });
  }, [progress]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 390 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%", borderRadius: 28 }}
    >
      <rect x="0" y="0" width="390" height="230" fill="#EAE4DC" />

      {/* City blocks */}
      <rect x="10" y="30" width="60" height="40" rx="8" fill="#DFD7CD" />
      <rect x="80" y="50" width="45" height="30" rx="6" fill="#D6CDC1" />
      <rect x="135" y="20" width="55" height="50" rx="8" fill="#DFD7CD" />
      <rect x="200" y="40" width="40" height="35" rx="6" fill="#D6CDC1" />
      <rect x="255" y="15" width="65" height="45" rx="8" fill="#DFD7CD" />
      <rect x="330" y="30" width="50" height="35" rx="7" fill="#D6CDC1" />

      {/* Grid lines */}
      {[90, 150, 210, 270, 330].map((x) => (
        <line key={x} x1={x} y1={0} x2={x} y2={230} stroke="#CCC2B5" strokeWidth="1" strokeDasharray="4 6" />
      ))}
      {[75, 130, 185].map((y) => (
        <line key={y} x1={0} y1={y} x2={390} y2={y} stroke="#CCC2B5" strokeWidth="1" strokeDasharray="4 6" />
      ))}

      {/* Route shadow */}
      <path
        className="route"
        d={PATH_D}
        stroke="#1C1C1C"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.08}
        fill="none"
      />

      {/* Route: completed */}
      <path
        d={PATH_D}
        stroke="#E91E8C"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={0.9}
      />

      {/* Route: remaining */}
      <path
        d={PATH_D}
        stroke="#C4BAB0"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 8"
        fill="none"
        opacity={0.5}
      />

      {/* Store */}
      <circle cx={28} cy={185} r={14} fill="#1C1C1C" />
      <text x={28} y={190} textAnchor="middle" fontSize="12" fill="white">🏪</text>

      {/* Destination */}
      <circle cx={348} cy={42} r={14} fill="#2DC653" />
      <text x={348} y={47} textAnchor="middle" fontSize="12" fill="white">🏠</text>

      {/* Courier */}
      <circle cx={dotPos.x} cy={dotPos.y} r={20} fill="#E91E8C" opacity={0.2} />
      <circle cx={dotPos.x} cy={dotPos.y} r={12} fill="#E91E8C" opacity={0.4} />
      <circle cx={dotPos.x} cy={dotPos.y} r={8} fill="#E91E8C" />
      <circle cx={dotPos.x - 2} cy={dotPos.y - 2.5} r={2.5} fill="white" opacity={0.7} />
    </svg>
  );
}

export function DesktopTracking() {
  const { profile, orderHistory, lastOrder, flavors, setActiveScreen } = useApp();
  const activeOrder = lastOrder || orderHistory.find((o) => o.status === "em andamento") || null;

  if (!activeOrder) {
    return (
      <div
        style={{
          padding: "80px 28px 120px",
          maxWidth: 600,
          margin: "0 auto",
          textAlign: "center",
          fontFamily: "'Outfit', sans-serif",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            background: "var(--muted)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#E91E8C",
            marginBottom: 8,
          }}
        >
          <Bike size={40} />
        </div>
        <h1
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: 32,
            fontWeight: 800,
            color: "var(--foreground)",
            lineHeight: 1.1,
          }}
        >
          Nenhum Pedido em Andamento
        </h1>
        <p
          style={{
            fontSize: 16,
            color: "var(--muted-foreground)",
            lineHeight: 1.6,
            maxWidth: 440,
          }}
        >
          Você não possui nenhuma entrega ativa no momento. Que tal dar uma olhada nos nossos sabores artesanais frescos e fazer um pedido?
        </p>
        <button
          onClick={() => setActiveScreen("home")}
          style={{
            padding: "12px 28px",
            borderRadius: 24,
            background: "#E91E8C",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontSize: 15,
            fontWeight: 700,
            transition: "transform 0.2s ease",
            boxShadow: "0 8px 24px rgba(233,30,140,0.25)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Ver Cardápio Completo
        </button>
      </div>
    );
  }

  const [eta, setEta] = useState(14 * 60 + 20);
  const [courierProgress, setCourierProgress] = useState(0.46);

  useEffect(() => {
    const timer = setInterval(() => {
      setEta((prev) => Math.max(0, prev - 1));
      setCourierProgress((prev) => {
        const next = prev + 0.0007;
        return next >= 0.94 ? 0.46 : next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const etaMin = Math.floor(eta / 60);
  const etaSec = eta % 60;

  const steps = [
    {
      label: "Pedido Confirmado",
      sub: "Recebido pela gelateria · 14:23",
      done: true,
      icon: <Package size={14} color="white" />,
    },
    {
      label: "Em Preparação Artesanal",
      sub: "Porções embaladas a -18°C · 14:28",
      done: true,
      icon: <Check size={14} color="white" />,
    },
    {
      label: "Saiu para Entrega",
      sub: "Rafael Souza a caminho em Pinheiros",
      done: false,
      active: true,
      icon: <Bike size={14} color="#E91E8C" />,
    },
    {
      label: "Entregue ao Cliente",
      sub: etaMin > 0 ? `Previsão em ~${etaMin} minutos` : "Chegando na sua porta!",
      done: false,
      active: false,
      icon: <Home size={14} color="#C4BAB0" />,
    },
  ];

  return (
    <div
      style={{
        padding: "48px 28px 96px",
        maxWidth: 1280,
        margin: "0 auto",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      {/* Top Breadcrumb / Header */}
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
              Rastreamento em Tempo Real
            </h1>
            <p style={{ fontSize: 13, color: "#8B7D6B", marginTop: 2 }}>
              Pedido #{activeOrder?.id || "MIM-2850"} · Pagamento aprovado
            </p>
          </div>
        </div>

        {/* ETA Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "#1C1C1C",
            color: "white",
            padding: "10px 20px",
            borderRadius: 22,
            boxShadow: "0 8px 24px rgba(28,28,28,0.2)",
          }}
        >
          <Clock size={16} color="#FFB800" />
          <div>
            <span style={{ fontSize: 11, opacity: 0.7, textTransform: "uppercase", display: "block", letterSpacing: "0.05em" }}>
              Chega em aproximadamente
            </span>
            <span
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: "#FFF",
              }}
            >
              {etaMin}:{String(etaSec).padStart(2, "0")} min
            </span>
          </div>
        </div>
      </div>

      {/* Grid Layout: Left Map, Right Timeline & Driver */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: 32,
          alignItems: "start",
        }}
      >
        {/* Left: Map Card */}
        <div
          style={{
            background: "white",
            borderRadius: 32,
            padding: 24,
            boxShadow: "0 12px 36px rgba(0,0,0,0.06)",
            border: "1px solid rgba(28,28,28,0.06)",
          }}
        >
          <div style={{ position: "relative", height: 380, borderRadius: 24, overflow: "hidden", marginBottom: 20 }}>
            <WideMapIllustration progress={courierProgress} />

            {/* Floating Live Pill on map */}
            <div
              style={{
                position: "absolute",
                bottom: 16,
                left: "50%",
                transform: "translateX(-50%)",
                background: "rgba(28,28,28,0.92)",
                backdropFilter: "blur(8px)",
                color: "white",
                borderRadius: 20,
                padding: "8px 20px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: 4, background: "#2DC653", boxShadow: "0 0 8px #2DC653" }} />
              <span style={{ fontSize: 13, fontWeight: 600 }}>
                Rafael está {etaMin > 5 ? "a 900m de você" : "entrando na sua rua!"}
              </span>
            </div>
          </div>

          {/* Delivery destination details */}
          <div
            style={{
              background: "#FFF8E1",
              borderRadius: 20,
              padding: 18,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                background: "#FFB800",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <MapPin size={20} color="white" />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1C" }}>
                {profile.street}{profile.complement ? `, ${profile.complement}` : ""}
              </p>
              <p style={{ fontSize: 13, color: "#8B7D6B" }}>
                {profile.neighborhood} · {profile.city} (Portaria / Recepção)
              </p>
            </div>
          </div>
        </div>

        {/* Right: Steps Timeline & Courier Info */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Timeline Card */}
          <div
            style={{
              background: "white",
              borderRadius: 32,
              padding: 28,
              boxShadow: "0 12px 36px rgba(0,0,0,0.06)",
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            <h3
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 18,
                fontWeight: 800,
                color: "#1C1C1C",
                marginBottom: 24,
              }}
            >
              Progresso da Entrega
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {steps.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 16, position: "relative" }}>
                  {/* Vertical Line */}
                  {i < steps.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        left: 17,
                        top: 36,
                        width: 2,
                        height: 38,
                        background: s.done ? "#2DC653" : "rgba(28,28,28,0.1)",
                        borderRadius: 1,
                      }}
                    />
                  )}

                  {/* Icon Node */}
                  <div style={{ flexShrink: 0, paddingTop: 2 }}>
                    {s.done ? (
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 18,
                          background: "#2DC653",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Check size={16} color="white" strokeWidth={2.5} />
                      </div>
                    ) : s.active ? (
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 18,
                          background: "#FFF0F7",
                          border: "2px solid #E91E8C",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {s.icon}
                      </div>
                    ) : (
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 18,
                          background: "#F0EBE3",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {s.icon}
                      </div>
                    )}
                  </div>

                  {/* Text */}
                  <div style={{ paddingBottom: i < steps.length - 1 ? 28 : 0, paddingTop: 4 }}>
                    <p
                      style={{
                        fontSize: 14,
                        fontWeight: s.active ? 700 : s.done ? 600 : 500,
                        color: s.active ? "#E91E8C" : s.done ? "#1C1C1C" : "#A69C90",
                      }}
                    >
                      {s.label}
                    </p>
                    <p style={{ fontSize: 12, color: "#8B7D6B", marginTop: 2 }}>
                      {s.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Courier Driver Card */}
          <div
            style={{
              background: "#1C1C1C",
              color: "white",
              borderRadius: 28,
              padding: 22,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 26,
                background: "#E91E8C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: "white",
                flexShrink: 0,
              }}
            >
              R
            </div>
            <div style={{ flex: 1 }}>
              <p
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "white",
                }}
              >
                Rafael Souza
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                <Star size={12} fill="#FFB800" stroke="#FFB800" />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>
                  4.9 · Honda CG 160 · Mochila Térmica
                </span>
              </div>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => toast("Ligando para o entregador Rafael...")}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  background: "rgba(255,255,255,0.12)",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                }}
              >
                <Phone size={17} />
              </button>
              <button
                onClick={() => toast("Abrindo conversa no WhatsApp com Rafael...")}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  background: "#2DC653",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                }}
              >
                <MessageCircle size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
