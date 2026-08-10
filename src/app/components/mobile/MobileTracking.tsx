import React, { useState, useEffect, useRef } from "react";
import { ArrowLeft, Clock, Package, Check, Bike, Home, Star, Phone, MessageCircle, MapPin } from "lucide-react";
import { toast } from "sonner";
import { CartItem, Flavor, UserProfile } from "../../data/types";
import { ILLUSTRATIONS } from "../../data/flavors";

const PATH_D = "M 28 185 C 70 185 105 155 145 135 C 185 115 235 108 285 78 C 310 63 325 52 348 42";

function MapIllustration({ progress }: { progress: number }) {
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
      style={{ width: "100%", height: "100%" }}
    >
      <rect x="0" y="0" width="390" height="230" fill="#F0EBE3" />
      <rect x="10" y="30" width="60" height="40" rx="8" fill="#E0D8CE" />
      <rect x="80" y="50" width="45" height="30" rx="6" fill="#E8E0D5" />
      <rect x="135" y="20" width="55" height="50" rx="8" fill="#E0D8CE" />
      <rect x="200" y="40" width="40" height="35" rx="6" fill="#E8E0D5" />
      <rect x="255" y="15" width="65" height="45" rx="8" fill="#E0D8CE" />
      <rect x="330" y="30" width="50" height="35" rx="7" fill="#E8E0D5" />

      {[90, 150, 210, 270, 330].map((x) => (
        <line key={x} x1={x} y1={0} x2={x} y2={230} stroke="#D4CAC0" strokeWidth="1" strokeDasharray="4 6" />
      ))}
      {[75, 130, 185].map((y) => (
        <line key={y} x1={0} y1={y} x2={390} y2={y} stroke="#D4CAC0" strokeWidth="1" strokeDasharray="4 6" />
      ))}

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
      <path
        d={PATH_D}
        stroke="#E91E8C"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="8 0"
        fill="none"
        opacity={0.9}
      />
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

      <circle cx={28} cy={185} r={14} fill="#1C1C1C" />
      <text x={28} y={190} textAnchor="middle" fontSize="12" fill="white">🏪</text>

      <circle cx={348} cy={42} r={14} fill="#2DC653" />
      <text x={348} y={47} textAnchor="middle" fontSize="12" fill="white">🏠</text>

      <circle cx={dotPos.x} cy={dotPos.y} r={18} fill="#E91E8C" opacity={0.18} />
      <circle cx={dotPos.x} cy={dotPos.y} r={12} fill="#E91E8C" opacity={0.3} />
      <circle cx={dotPos.x} cy={dotPos.y} r={8} fill="#E91E8C" />
      <circle cx={dotPos.x - 2} cy={dotPos.y - 2.5} r={2.5} fill="white" opacity={0.7} />
    </svg>
  );
}

export function MobileTracking({
  cart,
  flavors,
  total,
  onBack,
  profile,
}: {
  cart: CartItem[];
  flavors: Flavor[];
  total: number;
  onBack: () => void;
  profile: UserProfile;
}) {
  const [eta, setEta] = useState(11 * 60 + 47);
  const [courierProgress, setCourierProgress] = useState(0.42);

  useEffect(() => {
    const timer = setInterval(() => {
      setEta((prev) => Math.max(0, prev - 1));
      setCourierProgress((prev) => {
        const next = prev + 0.0008;
        return next >= 0.92 ? 0.42 : next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const etaMin = Math.floor(eta / 60);
  const etaSec = eta % 60;

  const steps = [
    { label: "Pedido recebido", sub: "14:23", done: true, icon: <Package size={14} color="white" /> },
    { label: "Em preparação", sub: "14:28 · Cozinha MIMO", done: true, icon: <Check size={14} color="white" /> },
    { label: "Saiu para entrega", sub: "14:35 · Rafael está a caminho", done: false, active: true, icon: <Bike size={14} color="#E91E8C" /> },
    { label: "Entregue", sub: "Estimado: " + (etaMin > 0 ? `${etaMin} min` : "chegando!"), done: false, active: false, icon: <Home size={14} color="#C4BAB0" /> },
  ];

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: "#FDFAF4", fontFamily: "'Outfit', sans-serif" }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 flex-shrink-0"
        style={{ paddingLeft: 24, paddingRight: 24, paddingTop: 56, paddingBottom: 12 }}
      >
        <button
          onClick={onBack}
          className="flex items-center justify-center"
          style={{ width: 40, height: 40, borderRadius: 20, background: "#F0EBE3", border: "none", cursor: "pointer" }}
        >
          <ArrowLeft size={18} color="#1C1C1C" />
        </button>
        <div>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 24, fontWeight: 800, color: "#1C1C1C", lineHeight: 1.1 }}>
            Rastreando pedido
          </h1>
          <p style={{ fontSize: 12, color: "#8B7D6B", marginTop: 2 }}>
            #MIM-2847 · {new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}
          </p>
        </div>

        <div
          className="flex items-center gap-1.5 ml-auto"
          style={{ background: "#1C1C1C", borderRadius: 20, paddingLeft: 12, paddingRight: 12, paddingTop: 6, paddingBottom: 6 }}
        >
          <Clock size={12} color="#FFB800" />
          <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 15, fontWeight: 800, color: "white" }}>
            {etaMin}:{String(etaSec).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none", paddingBottom: 36 }}>
        {/* Map */}
        <div style={{ marginLeft: 20, marginRight: 20, marginTop: 4, borderRadius: 24, overflow: "hidden", height: 200, position: "relative" }}>
          <MapIllustration progress={courierProgress} />
          <div
            style={{
              position: "absolute",
              bottom: 14,
              left: "50%",
              transform: "translateX(-50%)",
              background: "white",
              borderRadius: 20,
              padding: "6px 16px",
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: 4, background: "#E91E8C" }} />
            <span style={{ fontSize: 13, fontWeight: 600, color: "#1C1C1C" }}>
              Rafael está {etaMin > 5 ? "a caminho" : "quase chegando!"}
            </span>
          </div>
        </div>

        {/* Progress timeline */}
        <div
          style={{
            margin: "20px 20px 0",
            background: "white",
            borderRadius: 24,
            padding: 20,
            border: "1px solid rgba(28,28,28,0.06)",
          }}
        >
          <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 16, fontWeight: 700, color: "#1C1C1C", marginBottom: 20 }}>
            Progresso do pedido
          </p>

          {steps.map((s, i) => (
            <div key={i} className="flex gap-4" style={{ position: "relative" }}>
              {i < steps.length - 1 && (
                <div
                  style={{
                    position: "absolute",
                    left: 15,
                    top: 32,
                    width: 2,
                    height: 36,
                    background: s.done ? "#2DC653" : "rgba(28,28,28,0.1)",
                    borderRadius: 2,
                  }}
                />
              )}

              <div style={{ flexShrink: 0, paddingTop: 2 }}>
                {s.done ? (
                  <div style={{ width: 32, height: 32, borderRadius: 16, background: "#2DC653", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Check size={14} color="white" strokeWidth={2.5} />
                  </div>
                ) : s.active ? (
                  <div style={{ width: 32, height: 32, borderRadius: 16, background: "#FFF0F7", border: "2px solid #E91E8C", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {s.icon}
                  </div>
                ) : (
                  <div style={{ width: 32, height: 32, borderRadius: 16, background: "#F0EBE3", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {s.icon}
                  </div>
                )}
              </div>

              <div style={{ paddingBottom: i < steps.length - 1 ? 28 : 0, paddingTop: 4 }}>
                <p style={{ fontSize: 14, fontWeight: s.active ? 700 : s.done ? 600 : 400, color: s.active ? "#E91E8C" : s.done ? "#1C1C1C" : "#C4BAB0", lineHeight: 1.2 }}>
                  {s.label}
                </p>
                <p style={{ fontSize: 12, color: "#8B7D6B", marginTop: 3 }}>{s.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Courier card */}
        <div
          style={{
            margin: "14px 20px 0",
            background: "#1C1C1C",
            borderRadius: 24,
            padding: 20,
            display: "flex",
            alignItems: "center",
            gap: 14,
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
              flexShrink: 0,
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 22,
              fontWeight: 800,
              color: "white",
            }}
          >
            R
          </div>

          <div style={{ flex: 1 }}>
            <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 16, fontWeight: 700, color: "white" }}>
              Rafael Souza
            </p>
            <div className="flex items-center gap-1.5" style={{ marginTop: 2 }}>
              <Star size={11} fill="#FFB800" stroke="#FFB800" />
              <span style={{ fontSize: 12, color: "#8B7D6B" }}>4.9 · Honda CG 160</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => toast("Ligando para Rafael...")}
              style={{ width: 42, height: 42, borderRadius: 21, background: "rgba(255,255,255,0.1)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <Phone size={16} color="white" />
            </button>
            <button
              onClick={() => toast("Abrindo WhatsApp com Rafael...")}
              style={{ width: 42, height: 42, borderRadius: 21, background: "#E91E8C", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <MessageCircle size={16} color="white" />
            </button>
          </div>
        </div>

        {/* Back home */}
        <div style={{ paddingLeft: 20, paddingRight: 20, marginTop: 20 }}>
          <button
            onClick={onBack}
            className="w-full flex items-center justify-center"
            style={{
              height: 52,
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
            Voltar ao início
          </button>
        </div>
      </div>
    </div>
  );
}
