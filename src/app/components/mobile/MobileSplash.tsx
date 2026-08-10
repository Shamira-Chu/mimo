import React, { useState, useEffect } from "react";

export function MobileSplash({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShow(true), 100);
    const t2 = setTimeout(onDone, 3200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div
      className="absolute inset-0 overflow-hidden cursor-pointer select-none"
      style={{ background: "#FDFAF4", fontFamily: "'Outfit', sans-serif" }}
      onClick={onDone}
    >
      {/* Magenta blob */}
      <svg className="absolute -top-10 -right-10" width="270" height="270" viewBox="0 0 270 270" fill="none">
        <path
          d="M135 8 C192 12 254 50 260 115 C266 180 222 250 156 256 C90 262 18 222 6 158 C-6 94 32 26 94 10 C108 7 121 6 135 8Z"
          fill="#E91E8C"
        />
      </svg>

      {/* Yellow blob */}
      <svg className="absolute -bottom-14 -left-12" width="260" height="260" viewBox="0 0 260 260" fill="none">
        <path
          d="M130 8 C182 12 228 48 234 104 C240 160 206 215 150 232 C94 249 30 220 10 166 C-10 112 12 46 66 16 C84 6 107 5 130 8Z"
          fill="#FFB800"
        />
      </svg>

      {/* Blue orb */}
      <div
        className="absolute rounded-full"
        style={{ width: 110, height: 110, top: "42%", right: -22, background: "#00B4D8", opacity: 0.52 }}
      />

      {/* Center content */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          opacity: show ? 1 : 0,
          transform: show ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        {/* Logo mark */}
        <div
          className="flex items-center justify-center mb-7"
          style={{
            width: 76,
            height: 76,
            borderRadius: 22,
            background: "#E91E8C",
            boxShadow: "0 16px 48px rgba(233,30,140,0.35)",
          }}
        >
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <path d="M12 30 Q22 19 32 30 L28 42 Q22 47 16 42Z" fill="white" />
            <circle cx="22" cy="21" r="9" fill="white" opacity="0.95" />
            <circle cx="16" cy="25" r="5.5" fill="white" opacity="0.72" />
            <circle cx="28" cy="25" r="5.5" fill="white" opacity="0.72" />
            <circle cx="22" cy="14" r="4" fill="white" opacity="0.55" />
          </svg>
        </div>

        {/* Brand name */}
        <h1
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: 74,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-3px",
            color: "#1C1C1C",
          }}
        >
          MIMO
        </h1>

        <p
          style={{
            marginTop: 10,
            fontSize: 11,
            letterSpacing: "5px",
            textTransform: "uppercase",
            fontWeight: 600,
            color: "#8B7D6B",
            fontFamily: "'Outfit', sans-serif",
          }}
        >
          sorveteria artesanal
        </p>

        <p
          style={{
            marginTop: 36,
            fontSize: 15,
            color: "#1C1C1C",
            opacity: 0.6,
            textAlign: "center",
            lineHeight: 1.6,
            paddingLeft: 52,
            paddingRight: 52,
            fontFamily: "'Outfit', sans-serif",
          }}
        >
          Sabores que nascem da terra,
          <br />
          feitos para o agora.
        </p>
      </div>

      {/* Loading dots */}
      <div className="absolute flex gap-2.5" style={{ bottom: 52, left: 0, right: 0, justifyContent: "center" }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="rounded-full animate-bounce"
            style={{
              width: 8,
              height: 8,
              background: "#E91E8C",
              animationDelay: `${i * 0.18}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
