import { useState, useEffect, useRef } from "react";
import { Search, ShoppingBag, ArrowLeft, Star, Plus, Minus, X, Check, MapPin, Clock, Bike, Phone, MessageCircle, Package, Home, CreditCard, Wallet, Copy, ChevronDown, User, PenLine, ChevronRight, RotateCcw } from "lucide-react";
import { toast, Toaster } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

type Screen = "splash" | "home" | "detail" | "cart" | "payment" | "tracking" | "profile";
type Category = "todos" | "frutas" | "especiais" | "cremes";

interface Flavor {
  id: number;
  name: string;
  tagline: string;
  price: number;
  color: string;
  dark: boolean;
  description: string;
  ingredients: string[];
  rating: number;
  reviews: number;
  category: Category;
}

interface CartItem {
  flavorId: number;
  qty: number;
}

interface UserProfile {
  name: string;
  street: string;
  complement: string;
  neighborhood: string;
  city: string;
}

interface Order {
  id: string;
  date: Date;
  items: CartItem[];
  total: number;
  status: "entregue" | "em andamento";
}

const DEFAULT_PROFILE: UserProfile = {
  name: "Elena Santos",
  street: "R. dos Pinheiros, 1204",
  complement: "Apto 72",
  neighborhood: "Pinheiros",
  city: "São Paulo",
};

const INITIAL_HISTORY: Order[] = [
  {
    id: "BRM-1842",
    date: new Date(2026, 6, 31, 14, 23),
    items: [{ flavorId: 5, qty: 2 }, { flavorId: 1, qty: 1 }],
    total: 56,
    status: "entregue",
  },
  {
    id: "BRM-2103",
    date: new Date(2026, 7, 6, 19, 45),
    items: [{ flavorId: 4, qty: 1 }, { flavorId: 2, qty: 1 }],
    total: 46,
    status: "entregue",
  },
];

// ─── Data ────────────────────────────────────────────────────────────────────

const FLAVORS: Flavor[] = [
  {
    id: 1,
    name: "Maracujá & Mel",
    tagline: "Ácido, floral, vivo",
    price: 18,
    color: "#FFB800",
    dark: true,
    description:
      "Maracujá fresco da Bahia com mel silvestre artesanal e creme de leite orgânico. A acidez vibrante em equilíbrio perfeito com a doçura natural — como uma tarde de sol no Nordeste.",
    ingredients: ["Maracujá fresco", "Mel silvestre", "Creme orgânico", "Baunilha"],
    rating: 4.9,
    reviews: 312,
    category: "frutas",
  },
  {
    id: 2,
    name: "Açaí Amazônico",
    tagline: "Profundo, terroso, selvagem",
    price: 22,
    color: "#3D1F6B",
    dark: false,
    description:
      "Açaí puro do Pará, sem adição de xarope, com flor de sal do Ceará para realçar cada nota dessa fruta ancestral. O Brasil profundo em uma colherada.",
    ingredients: ["Açaí puro", "Flor de sal", "Banana-nanica", "Guaraná natural"],
    rating: 4.8,
    reviews: 256,
    category: "especiais",
  },
  {
    id: 3,
    name: "Manga & Gengibre",
    tagline: "Picante, doce, ousado",
    price: 20,
    color: "#FF6B35",
    dark: true,
    description:
      "Manga Tommy Atkins madura com gengibre fresco e pimenta-rosa. Um gelato que provoca e seduz em cada colherada, com o calor que cresce devagar.",
    ingredients: ["Manga Tommy", "Gengibre fresco", "Pimenta-rosa", "Lima siciliana"],
    rating: 4.7,
    reviews: 198,
    category: "frutas",
  },
  {
    id: 4,
    name: "Coco & Limão-Caviar",
    tagline: "Cremoso, cítrico, elegante",
    price: 24,
    color: "#00B4D8",
    dark: true,
    description:
      "Coco fresco do Nordeste com pérolas de limão-caviar australiano que estouram na boca. Textura única, sabor inesquecível — a sofisticação sem esforço.",
    ingredients: ["Coco fresco", "Limão-caviar", "Leite de coco", "Cardamomo"],
    rating: 4.9,
    reviews: 445,
    category: "especiais",
  },
  {
    id: 5,
    name: "Goiaba & Rosa",
    tagline: "Floral, doce, delicado",
    price: 19,
    color: "#E91E8C",
    dark: false,
    description:
      "Goiaba vermelha do interior paulista com água de rosas biodinâmica e coco torrado. Um gelato que cheira a jardim e sabe a saudade.",
    ingredients: ["Goiaba vermelha", "Água de rosas", "Coco torrado", "Açúcar de cana"],
    rating: 4.8,
    reviews: 387,
    category: "cremes",
  },
  {
    id: 6,
    name: "Cupuaçu & Baunilha",
    tagline: "Exótico, suave, surpreendente",
    price: 21,
    color: "#2DC653",
    dark: true,
    description:
      "Cupuaçu amazônico com baunilha de Madagascar — a combinação improvável que conquistou o paladar paulistano. O desconhecido que se torna favorito.",
    ingredients: ["Cupuaçu", "Baunilha Madagascar", "Creme double", "Cacau branco"],
    rating: 4.6,
    reviews: 143,
    category: "especiais",
  },
];

// ─── SVG Illustrations ────────────────────────────────────────────────────────

function IllustrationMaracuja({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="64" rx="50" ry="48" fill="#FFD60A" />
      <ellipse cx="60" cy="64" rx="40" ry="38" fill="#FFF8CC" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
        const x = 60 + Math.cos(a) * 25;
        const y = 64 + Math.sin(a) * 26;
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="4"
            ry="7"
            fill="#FF6B35"
            transform={`rotate(${(i / 10) * 360}, ${x}, ${y})`}
          />
        );
      })}
      <circle cx="60" cy="64" r="11" fill="#FFB800" />
      <path d="M60 14 Q64 8 70 5" stroke="#2DC653" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M70 5 Q82 1 76 13 Q70 15 70 5Z" fill="#2DC653" />
    </svg>
  );
}

function IllustrationAcai({ size = 120 }: { size?: number }) {
  const berries: [number, number, number][] = [
    [60, 38, 16], [44, 52, 13], [76, 52, 13], [52, 68, 13],
    [70, 68, 13], [60, 84, 14], [36, 66, 11], [84, 66, 11],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {berries.map(([cx, cy, r], i) => (
        <circle key={`b${i}`} cx={cx} cy={cy} r={r} fill={i % 2 === 0 ? "#3D1F6B" : "#6B35A8"} />
      ))}
      {berries.map(([cx, cy], i) => (
        <circle key={`h${i}`} cx={cx - 3} cy={cy - 3.5} r={3} fill="white" opacity="0.28" />
      ))}
      <path d="M60 20 Q52 11 54 3" stroke="#2DC653" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M60 20 Q68 11 66 3" stroke="#2DC653" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M54 3 Q60 0 66 3" stroke="#2DC653" strokeWidth="2" fill="none" />
    </svg>
  );
}

function IllustrationManga({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M62 12 C90 16 104 38 102 64 C100 90 82 106 58 106 C34 106 16 88 16 62 C16 36 34 8 62 12Z"
        fill="#FF8C00"
      />
      <ellipse cx="75" cy="48" rx="18" ry="22" fill="#FF4500" opacity="0.3" />
      <path d="M38 34 Q50 26 68 34" stroke="#FFD166" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M62 12 Q64 5 70 2" stroke="#5A8C4A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M70 2 Q84 -2 78 12 Q70 14 70 2Z" fill="#2DC653" />
    </svg>
  );
}

function IllustrationCoco({ size = 120 }: { size?: number }) {
  const pearls: [number, number][] = [[38, 82], [50, 90], [62, 86], [73, 78], [45, 94], [66, 95], [80, 88]];
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 64 Q18 22 60 22 Q102 22 102 64Z" fill="#8B5E3C" />
      <path d="M18 64 Q18 108 60 108 Q102 108 102 64Z" fill="#F5DEB3" />
      <path d="M26 64 Q26 100 60 100 Q94 100 94 64Z" fill="#FFFEF0" />
      {pearls.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={4.5} fill="#00B4D8" />
      ))}
      {pearls.map(([cx, cy], i) => (
        <circle key={`h${i}`} cx={cx - 1.2} cy={cy - 1.8} r={1.4} fill="white" opacity="0.6" />
      ))}
    </svg>
  );
}

function IllustrationGoiaba({ size = 120 }: { size?: number }) {
  const seeds: [number, number][] = [[48, 50], [43, 64], [50, 76], [60, 80]];
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 18 Q18 18 18 60 Q18 102 60 102 Z" fill="#E91E8C" />
      <path d="M60 28 Q28 28 28 60 Q28 90 60 90 Z" fill="#FF6BA8" />
      <path d="M60 18 Q102 18 102 60 Q102 102 60 102 Z" fill="#F5B8D8" opacity="0.45" />
      {seeds.map(([cx, cy], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={4.5} ry={3.5} fill="#FFCCE0" />
      ))}
      <line x1="60" y1="18" x2="60" y2="102" stroke="#E91E8C" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.5" />
      <path d="M72 12 Q88 4 82 18 Q74 20 72 12Z" fill="#2DC653" />
    </svg>
  );
}

function IllustrationCupuacu({ size = 120 }: { size?: number }) {
  const seeds: [number, number][] = [[44, 62], [54, 68], [64, 62], [50, 75], [62, 75]];
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="70" rx="44" ry="36" fill="#2DC653" />
      <path
        d="M16 65 Q28 54 40 65 Q52 76 64 65 Q76 54 88 65 Q100 76 104 70"
        stroke="#1A8C3A"
        strokeWidth="2"
        fill="none"
      />
      <ellipse cx="60" cy="70" rx="36" ry="28" fill="#F5F0DC" />
      {seeds.map(([cx, cy], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={7.5} ry={9} fill="#D4B483" />
      ))}
      <path d="M86 22 Q88 36 85 50" stroke="#8B6914" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M92 26 Q94 38 91 50" stroke="#C4960A" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.5" />
    </svg>
  );
}

const ILLUSTRATIONS: Record<number, ({ size }: { size?: number }) => JSX.Element> = {
  1: IllustrationMaracuja,
  2: IllustrationAcai,
  3: IllustrationManga,
  4: IllustrationCoco,
  5: IllustrationGoiaba,
  6: IllustrationCupuacu,
};

// ─── Splash Screen ────────────────────────────────────────────────────────────

function SplashScreen({ onDone }: { onDone: () => void }) {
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
      {/* Magenta blob — top right */}
      <svg className="absolute -top-10 -right-10" width="270" height="270" viewBox="0 0 270 270" fill="none">
        <path
          d="M135 8 C192 12 254 50 260 115 C266 180 222 250 156 256 C90 262 18 222 6 158 C-6 94 32 26 94 10 C108 7 121 6 135 8Z"
          fill="#E91E8C"
        />
      </svg>

      {/* Yellow blob — bottom left */}
      <svg className="absolute -bottom-14 -left-12" width="260" height="260" viewBox="0 0 260 260" fill="none">
        <path
          d="M130 8 C182 12 228 48 234 104 C240 160 206 215 150 232 C94 249 30 220 10 166 C-10 112 12 46 66 16 C84 6 107 5 130 8Z"
          fill="#FFB800"
        />
      </svg>

      {/* Blue orb — right center */}
      <div
        className="absolute rounded-full"
        style={{ width: 110, height: 110, top: "42%", right: -22, background: "#00B4D8", opacity: 0.52 }}
      />

      {/* Green leaf — top left */}
      <svg className="absolute" style={{ top: 88, left: 18 }} width="42" height="64" viewBox="0 0 42 64" fill="none">
        <path d="M21 3 Q42 18 38 44 Q34 60 21 62 Q8 60 4 44 Q0 18 21 3Z" fill="#2DC653" opacity="0.72" />
        <path d="M21 6 L21 60" stroke="#1A8C3A" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" fill="none" />
        {[1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M21 ${10 + i * 10} Q${21 - 9} ${14 + i * 10} ${21 - 13} ${12 + i * 10}`}
            stroke="#1A8C3A"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.35"
            fill="none"
          />
        ))}
      </svg>

      {/* Orange ring — bottom right */}
      <svg className="absolute" style={{ bottom: 130, right: 28 }} width="50" height="50" viewBox="0 0 50 50" fill="none">
        <circle cx="25" cy="25" r="20" fill="none" stroke="#FF6B35" strokeWidth="3" opacity="0.65" />
        <circle cx="25" cy="25" r="8" fill="#FF6B35" opacity="0.65" />
      </svg>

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

// ─── Home Screen ──────────────────────────────────────────────────────────────

function HomeScreen({
  flavors,
  category,
  setCategory,
  search,
  setSearch,
  cartCount,
  onSelectFlavor,
  onOpenCart,
  profile,
  onOpenProfile,
}: {
  flavors: Flavor[];
  category: Category;
  setCategory: (c: Category) => void;
  search: string;
  setSearch: (s: string) => void;
  cartCount: number;
  onSelectFlavor: (id: number) => void;
  onOpenCart: () => void;
  profile: UserProfile;
  onOpenProfile: () => void;
}) {
  const categories: { id: Category; label: string }[] = [
    { id: "todos", label: "Todos" },
    { id: "frutas", label: "Frutas" },
    { id: "especiais", label: "Especiais" },
    { id: "cremes", label: "Cremes" },
  ];

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: "#FDFAF4", fontFamily: "'Outfit', sans-serif" }}
    >
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        {/* Top bar */}
        <div className="flex items-start justify-between px-6" style={{ paddingTop: 56, paddingBottom: 4 }}>
          <div>
            <div className="flex items-center gap-1.5" style={{ marginBottom: 4 }}>
              <MapPin size={12} color="#8B7D6B" />
              <span style={{ fontSize: 12, color: "#8B7D6B", fontWeight: 500 }}>
                {profile.neighborhood}, {profile.city}
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 26,
                fontWeight: 700,
                color: "#1C1C1C",
                lineHeight: 1.15,
              }}
            >
              Olá, {profile.name.split(" ")[0]}! 👋
              <br />
              <span style={{ fontSize: 22 }}>O que te move hoje?</span>
            </h2>
          </div>
          <div className="flex items-center gap-2" style={{ marginTop: 4 }}>
            {/* Profile avatar */}
            <button
              onClick={onOpenProfile}
              className="flex items-center justify-center"
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                background: "#E91E8C",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 14,
                fontWeight: 800,
                color: "white",
              }}
            >
              {profile.name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase()}
            </button>
            {/* Cart */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center justify-center"
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                background: "#1C1C1C",
                border: "none",
                cursor: "pointer",
              }}
            >
              <ShoppingBag size={17} color="white" />
              {cartCount > 0 && (
                <span
                  className="absolute flex items-center justify-center"
                  style={{
                    top: -4,
                    right: -4,
                    width: 18,
                    height: 18,
                    borderRadius: 9,
                    background: "#E91E8C",
                    fontSize: 9,
                    fontWeight: 700,
                    color: "white",
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search */}
        <div style={{ paddingLeft: 24, paddingRight: 24, marginTop: 20 }}>
          <div
            className="flex items-center gap-3"
            style={{ background: "#F0EBE3", borderRadius: 16, paddingLeft: 16, paddingRight: 16, height: 48 }}
          >
            <Search size={15} color="#8B7D6B" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar sabores..."
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                fontSize: 14,
                color: "#1C1C1C",
                fontFamily: "'Outfit', sans-serif",
              }}
            />
          </div>
        </div>

        {/* Category pills */}
        <div style={{ marginTop: 20, paddingLeft: 24, paddingRight: 24 }}>
          <div className="flex gap-2" style={{ overflowX: "auto", scrollbarWidth: "none" }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                style={{
                  flexShrink: 0,
                  height: 36,
                  paddingLeft: 18,
                  paddingRight: 18,
                  borderRadius: 18,
                  background: category === cat.id ? "#1C1C1C" : "#F0EBE3",
                  color: category === cat.id ? "white" : "#8B7D6B",
                  fontSize: 13,
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Outfit', sans-serif",
                  transition: "background 0.2s ease, color 0.2s ease",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Section label */}
        <div
          className="flex items-center justify-between"
          style={{ paddingLeft: 24, paddingRight: 24, marginTop: 24, marginBottom: 4 }}
        >
          <p style={{ fontSize: 13, fontWeight: 600, color: "#8B7D6B", letterSpacing: "0.04em", textTransform: "uppercase" }}>
            {flavors.length} sabores
          </p>
        </div>

        {/* Flavor grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
            paddingLeft: 20,
            paddingRight: 20,
            paddingBottom: 36,
          }}
        >
          {flavors.map((flavor) => {
            const Illustration = ILLUSTRATIONS[flavor.id];
            return (
              <button
                key={flavor.id}
                onClick={() => onSelectFlavor(flavor.id)}
                style={{
                  background: flavor.color,
                  borderRadius: 22,
                  padding: 16,
                  textAlign: "left",
                  border: "none",
                  cursor: "pointer",
                  minHeight: 210,
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                {/* Illustration */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
                  <Illustration size={88} />
                </div>
                {/* Name */}
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    lineHeight: 1.25,
                    color: flavor.dark ? "#1C1C1C" : "white",
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    marginBottom: 2,
                  }}
                >
                  {flavor.name}
                </p>
                <p
                  style={{
                    fontSize: 11,
                    lineHeight: 1.3,
                    color: flavor.dark ? "rgba(28,28,28,0.65)" : "rgba(255,255,255,0.72)",
                  }}
                >
                  {flavor.tagline}
                </p>
                {/* Price + add */}
                <div
                  className="flex items-center justify-between"
                  style={{ marginTop: "auto", paddingTop: 10 }}
                >
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 800,
                      color: flavor.dark ? "#1C1C1C" : "white",
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                    }}
                  >
                    R${flavor.price}
                  </span>
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      background: flavor.dark ? "rgba(28,28,28,0.14)" : "rgba(255,255,255,0.28)",
                    }}
                  >
                    <Plus size={14} color={flavor.dark ? "#1C1C1C" : "white"} />
                  </div>
                </div>
              </button>
            );
          })}

          {flavors.length === 0 && (
            <div
              style={{
                gridColumn: "1 / -1",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: 200,
                gap: 12,
              }}
            >
              <p style={{ fontSize: 15, color: "#8B7D6B" }}>Nenhum sabor encontrado</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Detail Screen ────────────────────────────────────────────────────────────

function DetailScreen({
  flavor,
  cartItem,
  onBack,
  onAdd,
  onOpenCart,
  cartCount,
}: {
  flavor: Flavor;
  cartItem: CartItem | undefined;
  onBack: () => void;
  onAdd: () => void;
  onOpenCart: () => void;
  cartCount: number;
}) {
  const [tab, setTab] = useState<"sobre" | "ingredientes">("sobre");
  const Illustration = ILLUSTRATIONS[flavor.id];

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: "#FDFAF4", fontFamily: "'Outfit', sans-serif" }}
    >
      {/* Illustration header */}
      <div className="relative flex-shrink-0" style={{ height: 310, background: flavor.color }}>
        {/* Back */}
        <button
          onClick={onBack}
          className="absolute flex items-center justify-center"
          style={{
            top: 54,
            left: 20,
            width: 40,
            height: 40,
            borderRadius: 20,
            background: "rgba(0,0,0,0.16)",
            border: "none",
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          <ArrowLeft size={18} color={flavor.dark ? "#1C1C1C" : "white"} />
        </button>

        {/* Cart */}
        <button
          onClick={onOpenCart}
          className="absolute flex items-center justify-center"
          style={{
            top: 54,
            right: 20,
            width: 40,
            height: 40,
            borderRadius: 20,
            background: "rgba(0,0,0,0.16)",
            border: "none",
            cursor: "pointer",
            zIndex: 10,
          }}
        >
          <ShoppingBag size={18} color={flavor.dark ? "#1C1C1C" : "white"} />
          {cartCount > 0 && (
            <span
              className="absolute flex items-center justify-center"
              style={{
                top: -3,
                right: -3,
                width: 18,
                height: 18,
                borderRadius: 9,
                background: "#1C1C1C",
                fontSize: 9,
                fontWeight: 700,
                color: "white",
              }}
            >
              {cartCount}
            </span>
          )}
        </button>

        {/* Large illustration */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ paddingTop: 20 }}
        >
          <Illustration size={200} />
        </div>

        {/* Bottom wave */}
        <svg
          className="absolute bottom-0 left-0 right-0"
          height="44"
          viewBox="0 0 390 44"
          fill="none"
          preserveAspectRatio="none"
          style={{ width: "100%" }}
        >
          <path d="M0 44 Q195 4 390 44 L390 44 L0 44Z" fill="#FDFAF4" />
        </svg>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none", paddingBottom: 100 }}>
        <div style={{ paddingLeft: 24, paddingRight: 24 }}>
          {/* Title + price */}
          <div className="flex items-start justify-between" style={{ marginTop: 20 }}>
            <div style={{ flex: 1, marginRight: 16 }}>
              <h1
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: 30,
                  fontWeight: 800,
                  color: "#1C1C1C",
                  lineHeight: 1.1,
                }}
              >
                {flavor.name}
              </h1>
              <p style={{ marginTop: 4, fontSize: 14, color: "#8B7D6B" }}>{flavor.tagline}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: 30,
                  fontWeight: 800,
                  color: "#1C1C1C",
                  lineHeight: 1,
                }}
              >
                R${flavor.price}
              </p>
              <p style={{ fontSize: 12, color: "#8B7D6B", marginTop: 2 }}>por porção</p>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2" style={{ marginTop: 12 }}>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={13}
                  fill={s <= Math.floor(flavor.rating) ? "#FFB800" : "none"}
                  stroke={s <= Math.floor(flavor.rating) ? "#FFB800" : "#D4C8BA"}
                />
              ))}
            </div>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1C" }}>{flavor.rating}</span>
            <span style={{ fontSize: 13, color: "#8B7D6B" }}>({flavor.reviews} avaliações)</span>
          </div>

          {/* Tabs */}
          <div
            className="flex gap-1"
            style={{
              marginTop: 22,
              padding: 4,
              background: "#F0EBE3",
              borderRadius: 14,
            }}
          >
            {(["sobre", "ingredientes"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  flex: 1,
                  height: 38,
                  borderRadius: 11,
                  background: tab === t ? "#1C1C1C" : "transparent",
                  color: tab === t ? "white" : "#8B7D6B",
                  fontSize: 13,
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  transition: "background 0.2s ease, color 0.2s ease",
                  fontFamily: "'Outfit', sans-serif",
                  textTransform: "capitalize",
                }}
              >
                {t === "sobre" ? "Sobre" : "Ingredientes"}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div style={{ marginTop: 20, minHeight: 80 }}>
            {tab === "sobre" && (
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "#4A4A4A" }}>{flavor.description}</p>
            )}
            {tab === "ingredientes" && (
              <div className="flex flex-wrap gap-2">
                {flavor.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 20,
                      background: "#F0EBE3",
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#4A4A4A",
                    }}
                  >
                    {ing}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Reviews */}
          <div style={{ marginTop: 28 }}>
            <h3
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 18,
                fontWeight: 700,
                color: "#1C1C1C",
                marginBottom: 14,
              }}
            >
              Avaliações recentes
            </h3>
            {[
              {
                name: "Ana Luíza",
                date: "há 2 dias",
                rating: 5,
                text: "Melhor sorvete que já comi. O equilíbrio de sabores é perfeito!",
                color: "#E91E8C",
              },
              {
                name: "Pedro Marques",
                date: "há 5 dias",
                rating: 5,
                text: "A textura é surpreendente. Volto direto no outro dia.",
                color: "#00B4D8",
              },
              {
                name: "Camila Torres",
                date: "há 1 semana",
                rating: 4,
                text: "Muito bom, mas ia adorar uma opção vegana também.",
                color: "#2DC653",
              },
            ].map((rev, i) => (
              <div
                key={i}
                style={{
                  background: "#F0EBE3",
                  borderRadius: 18,
                  padding: 16,
                  marginBottom: 12,
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex items-center justify-center"
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 17,
                        background: rev.color,
                        fontSize: 13,
                        fontWeight: 700,
                        color: "white",
                      }}
                    >
                      {rev.name[0]}
                    </div>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1C" }}>{rev.name}</p>
                      <p style={{ fontSize: 11, color: "#8B7D6B" }}>{rev.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={10} fill={s <= rev.rating ? "#FFB800" : "none"} stroke="#FFB800" />
                    ))}
                  </div>
                </div>
                <p style={{ marginTop: 10, fontSize: 13, lineHeight: 1.55, color: "#4A4A4A" }}>{rev.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          paddingLeft: 24,
          paddingRight: 24,
          paddingBottom: 36,
          paddingTop: 16,
          background: "linear-gradient(to top, #FDFAF4 75%, transparent)",
        }}
      >
        <button
          onClick={onAdd}
          className="w-full flex items-center justify-center gap-2"
          style={{
            height: 56,
            borderRadius: 20,
            background: "#1C1C1C",
            color: "white",
            fontSize: 16,
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
            fontFamily: "'Outfit', sans-serif",
            transition: "transform 0.1s ease",
          }}
        >
          <Plus size={18} />
          {cartItem ? `Adicionar mais · ${cartItem.qty} no carrinho` : "Adicionar ao Carrinho"}
        </button>
      </div>
    </div>
  );
}

// ─── Cart Screen ──────────────────────────────────────────────────────────────

function CartScreen({
  cart,
  flavors,
  total,
  onBack,
  onRemove,
  onUpdateQty,
  onCheckout,
  profile,
}: {
  cart: CartItem[];
  flavors: Flavor[];
  total: number;
  onBack: () => void;
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, delta: number) => void;
  onCheckout: () => void;
  profile: UserProfile;
}) {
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
            flex: 1,
          }}
        >
          Meu Carrinho
        </h1>
        {cart.length > 0 && (
          <span
            style={{
              paddingLeft: 10,
              paddingRight: 10,
              paddingTop: 4,
              paddingBottom: 4,
              borderRadius: 20,
              background: "#E91E8C",
              fontSize: 12,
              fontWeight: 700,
              color: "white",
            }}
          >
            {cart.reduce((a, i) => a + i.qty, 0)} itens
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none", paddingBottom: 140 }}>
        {cart.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center"
            style={{ height: 300, gap: 16 }}
          >
            <div
              className="flex items-center justify-center"
              style={{ width: 72, height: 72, borderRadius: 36, background: "#F0EBE3" }}
            >
              <ShoppingBag size={28} color="#8B7D6B" />
            </div>
            <p style={{ fontSize: 15, fontWeight: 500, color: "#8B7D6B" }}>Seu carrinho está vazio</p>
            <button
              onClick={onBack}
              style={{
                height: 44,
                paddingLeft: 24,
                paddingRight: 24,
                borderRadius: 22,
                background: "#1C1C1C",
                color: "white",
                fontSize: 14,
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
                fontFamily: "'Outfit', sans-serif",
              }}
            >
              Explorar sabores
            </button>
          </div>
        ) : (
          <div style={{ paddingLeft: 20, paddingRight: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            {cart.map((item) => {
              const flavor = flavors.find((f) => f.id === item.flavorId)!;
              const Illustration = ILLUSTRATIONS[flavor.id];
              return (
                <div
                  key={item.flavorId}
                  className="flex items-center gap-3"
                  style={{ background: flavor.color, borderRadius: 22, padding: 14 }}
                >
                  {/* Mini illustration */}
                  <div style={{ flexShrink: 0 }}>
                    <Illustration size={58} />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: flavor.dark ? "#1C1C1C" : "white",
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {flavor.name}
                    </p>
                    <p style={{ fontSize: 12, color: flavor.dark ? "rgba(28,28,28,0.55)" : "rgba(255,255,255,0.65)", marginTop: 1 }}>
                      R$ {flavor.price} cada
                    </p>
                    {/* Qty controls */}
                    <div className="flex items-center gap-2" style={{ marginTop: 8 }}>
                      <button
                        onClick={() => onUpdateQty(item.flavorId, -1)}
                        className="flex items-center justify-center"
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          background: flavor.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.28)",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        <Minus size={12} color={flavor.dark ? "#1C1C1C" : "white"} />
                      </button>
                      <span
                        style={{
                          fontSize: 15,
                          fontWeight: 800,
                          color: flavor.dark ? "#1C1C1C" : "white",
                          width: 20,
                          textAlign: "center",
                          fontFamily: "'Bricolage Grotesque', sans-serif",
                        }}
                      >
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.flavorId, 1)}
                        className="flex items-center justify-center"
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          background: flavor.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.28)",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        <Plus size={12} color={flavor.dark ? "#1C1C1C" : "white"} />
                      </button>
                    </div>
                  </div>

                  {/* Price + remove */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      gap: 8,
                      flexShrink: 0,
                    }}
                  >
                    <button
                      onClick={() => onRemove(item.flavorId)}
                      className="flex items-center justify-center"
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 14,
                        background: flavor.dark ? "rgba(28,28,28,0.12)" : "rgba(255,255,255,0.28)",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      <X size={12} color={flavor.dark ? "#1C1C1C" : "white"} />
                    </button>
                    <p
                      style={{
                        fontSize: 17,
                        fontWeight: 800,
                        color: flavor.dark ? "#1C1C1C" : "white",
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                      }}
                    >
                      R${flavor.price * item.qty}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Order summary */}
            <div
              style={{
                background: "#F0EBE3",
                borderRadius: 22,
                padding: 20,
                marginTop: 4,
              }}
            >
              <p
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#1C1C1C",
                  marginBottom: 14,
                }}
              >
                Resumo do pedido
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 14, color: "#8B7D6B" }}>Subtotal</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#1C1C1C" }}>R$ {total}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontSize: 14, color: "#8B7D6B" }}>Entrega</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#2DC653" }}>Grátis</span>
              </div>
              <div
                style={{
                  height: 1,
                  background: "rgba(28,28,28,0.1)",
                  marginBottom: 14,
                }}
              />
              <div className="flex items-center justify-between">
                <span style={{ fontSize: 16, fontWeight: 700, color: "#1C1C1C" }}>Total</span>
                <span
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: 26,
                    fontWeight: 800,
                    color: "#1C1C1C",
                  }}
                >
                  R$ {total}
                </span>
              </div>
            </div>

            {/* Delivery note */}
            <div
              className="flex items-center gap-2"
              style={{
                background: "#FFF8E1",
                borderRadius: 16,
                padding: 14,
                marginTop: 0,
              }}
            >
              <MapPin size={14} color="#FFB800" />
              <p style={{ fontSize: 13, color: "#8B7D6B" }}>
                <span style={{ fontWeight: 600, color: "#1C1C1C" }}>{profile.neighborhood}, {profile.city}</span> · Entrega em ~25 min
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Checkout CTA */}
      {cart.length > 0 && (
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            paddingLeft: 24,
            paddingRight: 24,
            paddingBottom: 36,
            paddingTop: 16,
            background: "linear-gradient(to top, #FDFAF4 75%, transparent)",
          }}
        >
          <button
            onClick={onCheckout}
            className="w-full flex items-center justify-center"
            style={{
              height: 56,
              borderRadius: 20,
              background: "#E91E8C",
              color: "white",
              fontSize: 16,
              fontWeight: 700,
              border: "none",
              cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
              boxShadow: "0 12px 36px rgba(233,30,140,0.32)",
              transition: "transform 0.1s ease",
            }}
          >
            Finalizar Pedido · R$ {total}
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Tracking Screen ──────────────────────────────────────────────────────────

const PATH_D = "M 28 185 C 70 185 105 155 145 135 C 185 115 235 108 285 78 C 310 63 325 52 348 42";

function MapIllustration({ progress }: { progress: number }) {
  // progress: 0..1, position of courier along path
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
      {/* Background */}
      <rect x="0" y="0" width="390" height="230" fill="#F0EBE3" />

      {/* City blocks (abstract) */}
      <rect x="10" y="30" width="60" height="40" rx="8" fill="#E0D8CE" />
      <rect x="80" y="50" width="45" height="30" rx="6" fill="#E8E0D5" />
      <rect x="135" y="20" width="55" height="50" rx="8" fill="#E0D8CE" />
      <rect x="200" y="40" width="40" height="35" rx="6" fill="#E8E0D5" />
      <rect x="255" y="15" width="65" height="45" rx="8" fill="#E0D8CE" />
      <rect x="330" y="30" width="50" height="35" rx="7" fill="#E8E0D5" />

      {/* Grid lines */}
      {[90, 150, 210, 270, 330].map((x) => (
        <line key={x} x1={x} y1={0} x2={x} y2={230} stroke="#D4CAC0" strokeWidth="1" strokeDasharray="4 6" />
      ))}
      {[75, 130, 185].map((y) => (
        <line key={y} x1={0} y1={y} x2={390} y2={y} stroke="#D4CAC0" strokeWidth="1" strokeDasharray="4 6" />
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

      {/* Route: completed segment (magenta) */}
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

      {/* Route: remaining segment (dashed gray) */}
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

      {/* Store (origin) */}
      <circle cx={28} cy={185} r={14} fill="#1C1C1C" />
      <text x={28} y={190} textAnchor="middle" fontSize="12" fill="white">🏪</text>

      {/* Destination (home) */}
      <circle cx={348} cy={42} r={14} fill="#2DC653" />
      <text x={348} y={47} textAnchor="middle" fontSize="12" fill="white">🏠</text>

      {/* Courier dot */}
      <circle cx={dotPos.x} cy={dotPos.y} r={18} fill="#E91E8C" opacity={0.18} />
      <circle cx={dotPos.x} cy={dotPos.y} r={12} fill="#E91E8C" opacity={0.3} />
      <circle cx={dotPos.x} cy={dotPos.y} r={8} fill="#E91E8C" />
      <circle cx={dotPos.x - 2} cy={dotPos.y - 2.5} r={2.5} fill="white" opacity={0.7} />
    </svg>
  );
}

function TrackingScreen({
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

    const n1 = setTimeout(() =>
      toast("🏍️ Rafael saiu para entrega!", { description: "Pedido a caminho — cheque o mapa" }), 6000);
    const n2 = setTimeout(() =>
      toast("📍 Entregador a 500m de você!", { description: "Prepare-se para receber" }), 25000);

    return () => { clearInterval(timer); clearTimeout(n1); clearTimeout(n2); };
  }, []);

  const etaMin = Math.floor(eta / 60);
  const etaSec = eta % 60;

  const steps = [
    {
      label: "Pedido recebido",
      sub: "14:23",
      done: true,
      icon: <Package size={14} color="white" />,
    },
    {
      label: "Em preparação",
      sub: "14:28 · Cozinha Bruma",
      done: true,
      icon: <Check size={14} color="white" />,
    },
    {
      label: "Saiu para entrega",
      sub: "14:35 · Rafael está a caminho",
      done: false,
      active: true,
      icon: <Bike size={14} color="#E91E8C" />,
    },
    {
      label: "Entregue",
      sub: "Estimado: " + (etaMin > 0 ? `${etaMin} min` : "chegando!"),
      done: false,
      active: false,
      icon: <Home size={14} color="#C4BAB0" />,
    },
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
        <div>
          <h1
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 24,
              fontWeight: 800,
              color: "#1C1C1C",
              lineHeight: 1.1,
            }}
          >
            Rastreando pedido
          </h1>
          <p style={{ fontSize: 12, color: "#8B7D6B", marginTop: 2 }}>
            #BRM-2847 · {new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}
          </p>
        </div>

        {/* ETA badge */}
        <div
          className="flex items-center gap-1.5 ml-auto"
          style={{
            background: "#1C1C1C",
            borderRadius: 20,
            paddingLeft: 12,
            paddingRight: 12,
            paddingTop: 6,
            paddingBottom: 6,
          }}
        >
          <Clock size={12} color="#FFB800" />
          <span
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 15,
              fontWeight: 800,
              color: "white",
              letterSpacing: "-0.5px",
            }}
          >
            {etaMin}:{String(etaSec).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none", paddingBottom: 36 }}>
        {/* Map */}
        <div
          style={{
            marginLeft: 20,
            marginRight: 20,
            marginTop: 4,
            borderRadius: 24,
            overflow: "hidden",
            height: 200,
            position: "relative",
          }}
        >
          <MapIllustration progress={courierProgress} />

          {/* ETA overlay pill */}
          <div
            style={{
              position: "absolute",
              bottom: 14,
              left: "50%",
              transform: "translateX(-50%)",
              background: "white",
              borderRadius: 20,
              paddingLeft: 16,
              paddingRight: 16,
              paddingTop: 8,
              paddingBottom: 8,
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
          <p
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 16,
              fontWeight: 700,
              color: "#1C1C1C",
              marginBottom: 20,
            }}
          >
            Progresso do pedido
          </p>

          {steps.map((s, i) => (
            <div key={i} className="flex gap-4" style={{ position: "relative" }}>
              {/* Vertical line */}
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

              {/* Icon circle */}
              <div style={{ flexShrink: 0, paddingTop: 2 }}>
                {s.done ? (
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 16,
                      background: "#2DC653",
                    }}
                  >
                    <Check size={14} color="white" strokeWidth={2.5} />
                  </div>
                ) : s.active ? (
                  <div style={{ position: "relative", width: 32, height: 32 }}>
                    {/* Pulse rings */}
                    <div
                      style={{
                        position: "absolute",
                        inset: -6,
                        borderRadius: 22,
                        border: "2px solid #E91E8C",
                        opacity: 0.3,
                        animation: "ping 1.4s ease-in-out infinite",
                      }}
                    />
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 16,
                        background: "#FFF0F7",
                        border: "2px solid #E91E8C",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {s.icon}
                    </div>
                  </div>
                ) : (
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 16,
                      background: "#F0EBE3",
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
                    fontWeight: s.active ? 700 : s.done ? 600 : 400,
                    color: s.active ? "#E91E8C" : s.done ? "#1C1C1C" : "#C4BAB0",
                    lineHeight: 1.2,
                  }}
                >
                  {s.label}
                </p>
                <p
                  style={{
                    fontSize: 12,
                    color: s.done ? "#8B7D6B" : s.active ? "#8B7D6B" : "#C4BAB0",
                    marginTop: 3,
                  }}
                >
                  {s.sub}
                </p>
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
          {/* Avatar */}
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

          {/* Info */}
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
            <div className="flex items-center gap-1.5" style={{ marginTop: 2 }}>
              <Star size={11} fill="#FFB800" stroke="#FFB800" />
              <span style={{ fontSize: 12, color: "#8B7D6B" }}>4.9 · Honda CG 160</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <button
              className="flex items-center justify-center"
              style={{
                width: 42,
                height: 42,
                borderRadius: 21,
                background: "rgba(255,255,255,0.1)",
                border: "none",
                cursor: "pointer",
              }}
            >
              <Phone size={16} color="white" />
            </button>
            <button
              className="flex items-center justify-center"
              style={{
                width: 42,
                height: 42,
                borderRadius: 21,
                background: "#E91E8C",
                border: "none",
                cursor: "pointer",
              }}
            >
              <MessageCircle size={16} color="white" />
            </button>
          </div>
        </div>

        {/* Items summary */}
        <div
          style={{
            margin: "14px 20px 0",
            background: "#F0EBE3",
            borderRadius: 24,
            padding: 16,
          }}
        >
          <div className="flex items-center justify-between" style={{ marginBottom: 12 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1C" }}>Itens do pedido</p>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#E91E8C",
                fontFamily: "'Bricolage Grotesque', sans-serif",
              }}
            >
              R$ {total}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {cart.map((item) => {
              const f = flavors.find((fl) => fl.id === item.flavorId);
              if (!f) return null;
              const Ill = ILLUSTRATIONS[f.id];
              return (
                <div key={item.flavorId} className="flex items-center gap-3">
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      background: f.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Ill size={28} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "#1C1C1C" }}>{f.name}</p>
                    <p style={{ fontSize: 12, color: "#8B7D6B" }}>{item.qty}x · R$ {f.price * item.qty}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery address */}
        <div
          style={{
            margin: "14px 20px 0",
            background: "#FFF8E1",
            borderRadius: 20,
            padding: 16,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              background: "#FFB800",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <MapPin size={16} color="white" />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: "#1C1C1C" }}>{profile.street}{profile.complement ? `, ${profile.complement}` : ""}</p>
            <p style={{ fontSize: 12, color: "#8B7D6B" }}>{profile.neighborhood} · {profile.city}</p>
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

      {/* Pulse keyframe */}
      <style>{`
        @keyframes ping {
          0% { transform: scale(0.9); opacity: 0.4; }
          70% { transform: scale(1.4); opacity: 0; }
          100% { transform: scale(0.9); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// ─── QR Code Illustration ────────────────────────────────────────────────────

function QRCodeSVG({ size = 160 }: { size?: number }) {
  const CELLS = 21;

  const isFinder = (c: number, r: number): boolean => {
    const hit = (dc: number, dr: number) => {
      const lc = c - dc, lr = r - dr;
      if (lc < 0 || lc > 6 || lr < 0 || lr > 6) return false;
      const border = lc === 0 || lc === 6 || lr === 0 || lr === 6;
      const center = lc >= 2 && lc <= 4 && lr >= 2 && lr <= 4;
      return border || center;
    };
    return hit(0, 0) || hit(14, 0) || hit(0, 14);
  };

  const isSeparator = (c: number, r: number) =>
    (c === 7 && r <= 7) || (r === 7 && c <= 7) ||
    (c === 7 && r >= 14) || (r === 7 && c >= 14) ||
    (c === 13 && r <= 7) || (r === 7 && c >= 13);

  const isTiming = (c: number, r: number) =>
    (r === 6 && c >= 8 && c <= 12) || (c === 6 && r >= 8 && r <= 12);

  const isData = (c: number, r: number) => {
    if (isFinder(c, r) || isSeparator(c, r)) return false;
    if (c < 8 && r < 8) return false;
    if (c >= 14 && r < 8) return false;
    if (c < 8 && r >= 14) return false;
    if (isTiming(c, r)) return (c + r) % 2 === 0;
    const v = (c * 13 + r * 7 + (c ^ r) * 3) % 11;
    return v < 5;
  };

  const cells: { c: number; r: number }[] = [];
  for (let r = 0; r < CELLS; r++) {
    for (let c = 0; c < CELLS; c++) {
      if (isFinder(c, r) || isData(c, r)) cells.push({ c, r });
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${CELLS} ${CELLS}`}
      style={{ display: "block", imageRendering: "pixelated" }}
    >
      <rect width={CELLS} height={CELLS} fill="white" />
      {cells.map(({ c, r }) => (
        <rect key={`${c}-${r}`} x={c} y={r} width={1} height={1} fill="#1C1C1C" rx="0.08" />
      ))}
    </svg>
  );
}

// ─── Payment Screen ───────────────────────────────────────────────────────────

type PayMethod = "pix" | "card" | "voucher";

function PaymentScreen({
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
  const [installments, setInstallments] = useState(1);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setPixTimer((p) => Math.max(0, p - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const pixMin = Math.floor(pixTimer / 60);
  const pixSec = pixTimer % 60;
  const PIX_KEY = "bruma@sorveteria.com.br";

  const formatCardNum = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExpiry = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length >= 3 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  };

  const displayNum = cardNum || "•••• •••• •••• ••••";
  const displayName = cardName || "NOME NO CARTÃO";
  const displayExpiry = cardExpiry || "MM/AA";

  const methods: { id: PayMethod; label: string; icon: JSX.Element }[] = [
    { id: "pix", label: "PIX", icon: <Wallet size={14} /> },
    { id: "card", label: "Cartão", icon: <CreditCard size={14} /> },
    { id: "voucher", label: "Vale", icon: <Check size={14} /> },
  ];

  const inputStyle = {
    width: "100%",
    background: "#F0EBE3",
    border: "none",
    outline: "none",
    borderRadius: 12,
    padding: "14px 16px",
    fontSize: 14,
    color: "#1C1C1C",
    fontFamily: "'Outfit', sans-serif",
    boxSizing: "border-box" as const,
  };

  const labelStyle = {
    fontSize: 11,
    fontWeight: 600,
    color: "#8B7D6B",
    letterSpacing: "0.04em",
    textTransform: "uppercase" as const,
    marginBottom: 6,
  };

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
          style={{ width: 40, height: 40, borderRadius: 20, background: "#F0EBE3", border: "none", cursor: "pointer" }}
        >
          <ArrowLeft size={18} color="#1C1C1C" />
        </button>
        <div style={{ flex: 1 }}>
          <h1
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 24,
              fontWeight: 800,
              color: "#1C1C1C",
              lineHeight: 1.1,
            }}
          >
            Pagamento
          </h1>
          <p style={{ fontSize: 12, color: "#8B7D6B", marginTop: 2 }}>Pedido #BRM-2847</p>
        </div>
        <div
          style={{
            background: "#1C1C1C",
            borderRadius: 20,
            paddingLeft: 16,
            paddingRight: 16,
            paddingTop: 8,
            paddingBottom: 8,
          }}
        >
          <span
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 18,
              fontWeight: 800,
              color: "white",
            }}
          >
            R${total}
          </span>
        </div>
      </div>

      {/* Method tabs */}
      <div style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 4 }}>
        <div
          style={{
            display: "flex",
            gap: 6,
            background: "#F0EBE3",
            borderRadius: 16,
            padding: 4,
          }}
        >
          {methods.map((m) => (
            <button
              key={m.id}
              onClick={() => setMethod(m.id)}
              style={{
                flex: 1,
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
                transition: "background 0.2s, color 0.2s",
              }}
            >
              {m.icon}
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none", paddingBottom: 120 }}>

        {/* ── PIX ── */}
        {method === "pix" && (
          <div style={{ padding: "16px 20px 0" }}>
            {/* QR code card */}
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
                  background: "#F0EBE3",
                  borderRadius: 18,
                  padding: 16,
                  marginBottom: 16,
                }}
              >
                <QRCodeSVG size={160} />
              </div>
              <p
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#1C1C1C",
                }}
              >
                R$ {total},00
              </p>
              <p style={{ fontSize: 13, color: "#8B7D6B", marginTop: 4 }}>
                Escaneie com o app do seu banco
              </p>

              {/* Timer */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  marginTop: 12,
                  background: pixTimer < 60 ? "#FFF0F0" : "#F0EBE3",
                  borderRadius: 20,
                  paddingLeft: 12,
                  paddingRight: 12,
                  paddingTop: 6,
                  paddingBottom: 6,
                }}
              >
                <Clock size={12} color={pixTimer < 60 ? "#FF4444" : "#8B7D6B"} />
                <span style={{ fontSize: 12, fontWeight: 600, color: pixTimer < 60 ? "#FF4444" : "#8B7D6B" }}>
                  Expira em {pixMin}:{String(pixSec).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* PIX key copy */}
            <div
              style={{
                background: "#F0EBE3",
                borderRadius: 18,
                padding: 16,
                marginTop: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 11, fontWeight: 600, color: "#8B7D6B", letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 3 }}>
                  Chave PIX
                </p>
                <p style={{ fontSize: 14, fontWeight: 600, color: "#1C1C1C", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {PIX_KEY}
                </p>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(PIX_KEY);
                  setCopied(true);
                  toast.success("Chave PIX copiada!");
                  setTimeout(() => setCopied(false), 2000);
                }}
                style={{
                  flexShrink: 0,
                  height: 38,
                  paddingLeft: 14,
                  paddingRight: 14,
                  borderRadius: 12,
                  background: copied ? "#2DC653" : "#1C1C1C",
                  color: "white",
                  fontSize: 13,
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "'Outfit', sans-serif",
                  transition: "background 0.2s",
                }}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? "Copiado!" : "Copiar"}
              </button>
            </div>

            {/* Banks accepted */}
            <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
              {["Nubank", "Inter", "C6", "BTG", "BB"].map((b) => (
                <div
                  key={b}
                  style={{
                    flex: 1,
                    height: 36,
                    background: "#F0EBE3",
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#8B7D6B",
                  }}
                >
                  {b}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── CARTÃO ── */}
        {method === "card" && (
          <div style={{ padding: "16px 20px 0" }}>
            {/* Card preview */}
            <div
              onClick={() => setFlipped((f) => !f)}
              style={{
                height: 190,
                borderRadius: 22,
                background: flipped
                  ? "linear-gradient(135deg, #1C1C1C 0%, #3D3D3D 100%)"
                  : "linear-gradient(135deg, #E91E8C 0%, #3D1F6B 100%)",
                padding: 24,
                marginBottom: 20,
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
                transition: "background 0.4s ease",
                boxShadow: "0 16px 48px rgba(233,30,140,0.28)",
              }}
            >
              {/* Decorative circles */}
              <div style={{ position: "absolute", top: -30, right: -30, width: 140, height: 140, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
              <div style={{ position: "absolute", top: 30, right: 20, width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />

              {!flipped ? (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ display: "flex", gap: 4 }}>
                      <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#FFB800", opacity: 0.9 }} />
                      <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#FF6B35", opacity: 0.7, marginLeft: -12 }} />
                    </div>
                    <span style={{ fontSize: 16, fontWeight: 800, color: "white", opacity: 0.9, fontFamily: "monospace", letterSpacing: 1 }}>VISA</span>
                  </div>
                  <p style={{ marginTop: 24, fontSize: 18, fontWeight: 700, color: "white", letterSpacing: 3, fontFamily: "monospace" }}>
                    {cardNum || "•••• •••• •••• ••••"}
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 20 }}>
                    <div>
                      <p style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 2 }}>Titular</p>
                      <p style={{ fontSize: 13, fontWeight: 600, color: "white", letterSpacing: 1 }}>{displayName}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 2 }}>Validade</p>
                      <p style={{ fontSize: 13, fontWeight: 600, color: "white" }}>{displayExpiry}</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ width: "100%", height: 36, background: "rgba(0,0,0,0.4)", borderRadius: 4, marginTop: 20 }} />
                  <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
                    <div style={{ background: "white", borderRadius: 6, paddingLeft: 14, paddingRight: 14, paddingTop: 8, paddingBottom: 8 }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1C", letterSpacing: 3, fontFamily: "monospace" }}>
                        {cardCvv || "•••"}
                      </p>
                    </div>
                  </div>
                  <p style={{ textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 20 }}>
                    Toque para voltar
                  </p>
                </>
              )}
            </div>

            {/* Form */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <p style={labelStyle}>Número do cartão</p>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="0000 0000 0000 0000"
                  value={cardNum}
                  onChange={(e) => setCardNum(formatCardNum(e.target.value))}
                  style={inputStyle}
                />
              </div>
              <div>
                <p style={labelStyle}>Nome do titular</p>
                <input
                  type="text"
                  placeholder="Como no cartão"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value.toUpperCase())}
                  style={inputStyle}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <p style={labelStyle}>Validade</p>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="MM/AA"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <p style={labelStyle}>CVV</p>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="•••"
                    value={cardCvv}
                    maxLength={4}
                    onFocus={() => setFlipped(true)}
                    onBlur={() => setFlipped(false)}
                    onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Installments */}
              <div>
                <p style={labelStyle}>Parcelamento</p>
                <div style={{ position: "relative" }}>
                  <select
                    value={installments}
                    onChange={(e) => setInstallments(Number(e.target.value))}
                    style={{
                      ...inputStyle,
                      appearance: "none",
                      WebkitAppearance: "none",
                      paddingRight: 40,
                    }}
                  >
                    {[1, 2, 3].map((n) => (
                      <option key={n} value={n}>
                        {n === 1 ? `1x R$${total} (sem juros)` : `${n}x R$${(total / n).toFixed(2)} (sem juros)`}
                      </option>
                    ))}
                  </select>
                  <div style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                    <ChevronDown size={16} color="#8B7D6B" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── VOUCHER ── */}
        {method === "voucher" && (
          <div style={{ padding: "16px 20px 0" }}>
            <div
              style={{
                background: "linear-gradient(135deg, #2DC653 0%, #00B4D8 100%)",
                borderRadius: 24,
                padding: 28,
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 12px 40px rgba(45,198,83,0.28)",
              }}
            >
              <div style={{ position: "absolute", top: -20, right: -20, width: 110, height: 110, borderRadius: "50%", background: "rgba(255,255,255,0.12)" }} />
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  background: "rgba(255,255,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}
              >
                <Wallet size={28} color="white" />
              </div>
              <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 22, fontWeight: 800, color: "white", marginBottom: 6 }}>
                Vale-Refeição
              </p>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>Aceitamos Alelo, Sodexo e VR</p>
            </div>

            <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
              {["Alelo", "Sodexo", "VR Benefícios"].map((brand, i) => {
                const colors = ["#FF6B35", "#8B1D2B", "#003087"];
                return (
                  <div
                    key={brand}
                    style={{
                      background: "#F0EBE3",
                      borderRadius: 16,
                      padding: 16,
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        background: colors[i],
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <CreditCard size={18} color="white" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, fontWeight: 600, color: "#1C1C1C" }}>{brand}</p>
                      <p style={{ fontSize: 12, color: "#8B7D6B" }}>Débito imediato · Sem taxas</p>
                    </div>
                    <div style={{ width: 20, height: 20, borderRadius: 10, border: "2px solid #D4CAC0" }} />
                  </div>
                );
              })}
            </div>

            <div
              style={{
                marginTop: 16,
                background: "#FFF8E1",
                borderRadius: 16,
                padding: 14,
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
              }}
            >
              <div style={{ width: 18, height: 18, borderRadius: 9, background: "#FFB800", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                <span style={{ fontSize: 10, fontWeight: 800, color: "white" }}>!</span>
              </div>
              <p style={{ fontSize: 12, color: "#8B7D6B", lineHeight: 1.55 }}>
                Apresente o cartão físico ou aproxime o celular na maquininha na entrega.
              </p>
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
          Confirmar Pagamento · R${total}
        </button>
      </div>
    </div>
  );
}

// ─── Profile Screen ───────────────────────────────────────────────────────────

function ProfileScreen({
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

  const initials = profile.name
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

  const formatDate = (d: Date) =>
    d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });

  const ACCENT_COLORS = ["#E91E8C", "#FFB800", "#00B4D8", "#2DC653", "#FF6B35"];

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

        {/* Payment method */}
        <div style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 20 }}>
          <div
            style={{
              background: "white",
              borderRadius: 24,
              padding: 20,
              border: "1px solid rgba(28,28,28,0.06)",
            }}
          >
            {sectionTitle("Pagamento salvo")}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                background: "linear-gradient(135deg, #E91E8C 0%, #3D1F6B 100%)",
                borderRadius: 18,
                padding: 16,
              }}
            >
              <CreditCard size={22} color="white" />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 700, color: "white" }}>Visa ●●●● 4242</p>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", marginTop: 1 }}>Válido até 08/29</p>
              </div>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: "#2DC653" }} />
            </div>
            <button
              style={{
                width: "100%",
                marginTop: 10,
                height: 40,
                borderRadius: 12,
                background: "#F0EBE3",
                color: "#8B7D6B",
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
              <Plus size={13} />
              Adicionar cartão
            </button>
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
                {orderHistory.map((order, oi) => {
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
                      {/* Flavor mini-cards */}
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
                        {order.items.length > 3 && (
                          <div
                            style={{
                              width: 44,
                              height: 44,
                              borderRadius: 12,
                              background: "#E0D8CE",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 12,
                              fontWeight: 700,
                              color: "#8B7D6B",
                            }}
                          >
                            +{order.items.length - 3}
                          </div>
                        )}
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

        {/* Reset / logout */}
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
            Sair da conta
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [selectedId, setSelectedId] = useState<number>(1);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderedCart, setOrderedCart] = useState<CartItem[]>([]);
  const [orderedTotal, setOrderedTotal] = useState(0);
  const [category, setCategory] = useState<Category>("todos");
  const [search, setSearch] = useState("");
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [orderHistory, setOrderHistory] = useState<Order[]>(INITIAL_HISTORY);

  const cartCount = cart.reduce((a, i) => a + i.qty, 0);
  const cartTotal = cart.reduce((acc, item) => {
    const f = FLAVORS.find((f) => f.id === item.flavorId);
    return acc + (f ? f.price * item.qty : 0);
  }, 0);

  const addToCart = (id: number) => {
    const flavor = FLAVORS.find((f) => f.id === id);
    setCart((prev) => {
      const existing = prev.find((i) => i.flavorId === id);
      if (existing) {
        toast.success(`+1 ${flavor?.name}`, { description: `R$${flavor?.price} · ${existing.qty + 1} no carrinho` });
        return prev.map((i) => (i.flavorId === id ? { ...i, qty: i.qty + 1 } : i));
      }
      toast.success(`${flavor?.name} adicionado!`, { description: `R$${flavor?.price} · 1 porção` });
      return [...prev, { flavorId: id, qty: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    const flavor = FLAVORS.find((f) => f.id === id);
    toast(`${flavor?.name} removido do carrinho`);
    setCart((prev) => prev.filter((i) => i.flavorId !== id));
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev.map((i) => (i.flavorId === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i)).filter((i) => i.qty > 0)
    );
  };

  const filteredFlavors = FLAVORS.filter((f) => {
    const matchCat = category === "todos" || f.category === category;
    const matchSearch = search === "" || f.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const selectedFlavor = FLAVORS.find((f) => f.id === selectedId) ?? FLAVORS[0];

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#E8E0D8",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 390,
          height: "100%",
          maxHeight: 844,
          overflow: "hidden",
          background: "#FDFAF4",
          boxShadow: "0 32px 80px rgba(0,0,0,0.18)",
        }}
      >
        {screen === "splash" && (
          <SplashScreen onDone={() => setScreen("home")} />
        )}

        {screen === "home" && (
          <HomeScreen
            flavors={filteredFlavors}
            category={category}
            setCategory={setCategory}
            search={search}
            setSearch={setSearch}
            cartCount={cartCount}
            onSelectFlavor={(id) => {
              setSelectedId(id);
              setScreen("detail");
            }}
            onOpenCart={() => setScreen("cart")}
            profile={profile}
            onOpenProfile={() => setScreen("profile")}
          />
        )}

        {screen === "detail" && (
          <DetailScreen
            flavor={selectedFlavor}
            cartItem={cart.find((i) => i.flavorId === selectedId)}
            onBack={() => setScreen("home")}
            onAdd={() => addToCart(selectedId)}
            onOpenCart={() => setScreen("cart")}
            cartCount={cartCount}
          />
        )}

        {screen === "cart" && (
          <CartScreen
            cart={cart}
            flavors={FLAVORS}
            total={cartTotal}
            onBack={() => setScreen("home")}
            onRemove={removeFromCart}
            onUpdateQty={updateQty}
            onCheckout={() => setScreen("payment")}
            profile={profile}
          />
        )}

        {screen === "payment" && (
          <PaymentScreen
            total={cartTotal}
            cart={cart}
            flavors={FLAVORS}
            onBack={() => setScreen("cart")}
            onConfirm={() => {
              const newOrder: Order = {
                id: `BRM-${2848 + orderHistory.filter((o) => o.status === "em andamento").length}`,
                date: new Date(),
                items: [...cart],
                total: cartTotal,
                status: "em andamento",
              };
              setOrderHistory((prev) => [newOrder, ...prev]);
              setOrderedCart([...cart]);
              setOrderedTotal(cartTotal);
              setCart([]);
              toast.success("Pedido confirmado!", {
                description: "Rafael está a caminho — ~12 min",
              });
              setScreen("tracking");
            }}
          />
        )}

        {screen === "tracking" && (
          <TrackingScreen
            cart={orderedCart}
            flavors={FLAVORS}
            total={orderedTotal}
            onBack={() => setScreen("home")}
            profile={profile}
          />
        )}

        {screen === "profile" && (
          <ProfileScreen
            profile={profile}
            onSave={(p) => setProfile(p)}
            orderHistory={orderHistory}
            onBack={() => setScreen("home")}
          />
        )}
      </div>

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: "'Outfit', sans-serif",
            fontSize: 14,
            fontWeight: 600,
            borderRadius: 16,
            background: "#1C1C1C",
            color: "white",
            border: "none",
            maxWidth: 340,
          },
          descriptionStyle: {
            color: "rgba(255,255,255,0.75)",
            fontSize: 12,
            fontWeight: 400,
          },
        }}
      />
    </div>
  );
}
