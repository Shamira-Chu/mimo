import React from "react";
import { Flavor, PortionOption } from "./types";

// ─── SVG Illustrations ────────────────────────────────────────────────────────

export function IllustrationMaracuja({ size = 120 }: { size?: number }) {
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

export function IllustrationAcai({ size = 120 }: { size?: number }) {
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

export function IllustrationManga({ size = 120 }: { size?: number }) {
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

export function IllustrationCoco({ size = 120 }: { size?: number }) {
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

export function IllustrationGoiaba({ size = 120 }: { size?: number }) {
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

export function IllustrationCupuacu({ size = 120 }: { size?: number }) {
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

export const ILLUSTRATIONS: Record<number, React.FC<{ size?: number }>> = {
  1: IllustrationMaracuja,
  2: IllustrationAcai,
  3: IllustrationManga,
  4: IllustrationCoco,
  5: IllustrationGoiaba,
  6: IllustrationCupuacu,
};

// ─── Portions ─────────────────────────────────────────────────────────────────

export const PORTION_OPTIONS: PortionOption[] = [
  { id: "copinho", name: "Copinho Individual", weight: "120g", priceMultiplier: 1.0 },
  { id: "casquinha", name: "Casquinha Crocante", weight: "140g", priceMultiplier: 1.15 },
  { id: "pote-500", name: "Pote Compartilhar", weight: "500g", priceMultiplier: 2.5 },
  { id: "pote-1000", name: "Pote Família Artesanal", weight: "1000g", priceMultiplier: 4.2 },
];

// ─── Flavors Catalog ──────────────────────────────────────────────────────────

export const FLAVORS: Flavor[] = [
  {
    id: 1,
    name: "Maracujá & Mel",
    tagline: "Ácido, floral, vivo",
    price: 18,
    color: "#FFB800",
    dark: true,
    description:
      "Maracujá fresco colhido no Recôncavo Baiano com mel silvestre de flores nativas e creme de leite orgânico. A acidez vibrante em equilíbrio perfeito com a doçura natural — como uma tarde ensolarada e refrescante.",
    origin: "Recôncavo Baiano",
    originRegion: "Bahia (Nordeste)",
    ingredients: ["Maracujá da Caatinga", "Mel silvestre orgânico", "Creme de leite biodinâmico", "Fava de baunilha"],
    dietary: ["organico", "sem-gluten", "artesanal"],
    sensory: {
      sweetness: 3,
      acidity: 5,
      creaminess: 4,
      intensity: 4,
    },
    rating: 4.9,
    reviewsCount: 312,
    reviewsList: [
      {
        name: "Ana Luíza",
        date: "há 2 dias",
        rating: 5,
        text: "Melhor sorvete que já provei na vida. O contraste da acidez do maracujá com o mel é divino!",
        color: "#E91E8C",
      },
      {
        name: "Lucas Fernandes",
        date: "há 4 dias",
        rating: 5,
        text: "Textura sedosa impecável. Dá para sentir o frescor da fruta pura em cada colherada.",
        color: "#FFB800",
      },
      {
        name: "Marcela Rios",
        date: "há 1 semana",
        rating: 4,
        text: "Muito saboroso e equilibrado. Aprovadíssimo para os dias quentes.",
        color: "#2DC653",
      },
    ],
    category: "frutas",
    badge: "Mais Pedido",
  },
  {
    id: 2,
    name: "Açaí Amazônico",
    tagline: "Profundo, terroso, selvagem",
    price: 22,
    color: "#3D1F6B",
    textColor: "#FFFFFF",
    dark: false,
    description:
      "Açaí selvagem de várzea do Vale do Juruá, batido puro sem xaropes artificiais, finalizado com pitadas de flor de sal do Ceará para despertar as notas achocolatadas da baga. A força da floresta em sua essência mais pura.",
    origin: "Vale do Juruá",
    originRegion: "Acre / Pará (Amazônia)",
    ingredients: ["Açaí puro de extração sustentável", "Flor de sal de Mossoró", "Banana-nanica madura", "Extrato natural de guaraná"],
    dietary: ["vegano", "organico", "sem-lactose", "sem-gluten"],
    sensory: {
      sweetness: 2,
      acidity: 2,
      creaminess: 5,
      intensity: 5,
    },
    rating: 4.8,
    reviewsCount: 256,
    reviewsList: [
      {
        name: "Pedro Marques",
        date: "há 5 dias",
        rating: 5,
        text: "Açaí de verdade, sem aquele gosto artificial de xarope. O toque de flor de sal é genial!",
        color: "#00B4D8",
      },
      {
        name: "Beatriz Nogueira",
        date: "há 1 semana",
        rating: 5,
        text: "Super cremoso e muito autêntico. Perfeito para o pré-treino.",
        color: "#E91E8C",
      },
    ],
    category: "especiais",
    badge: "100% Vegano",
  },
  {
    id: 3,
    name: "Manga & Gengibre",
    tagline: "Picante, doce, ousado",
    price: 20,
    color: "#FF6B35",
    textColor: "#FFFFFF",
    dark: true,
    description:
      "Manga Palmer madura cultivada no Vale do São Francisco, infusionada com lascas de gengibre fresco ralado na hora e grãos crocantes de pimenta-rosa da Mata Atlântica. Um gelato que provoca e aquece o paladar suavemente.",
    origin: "Vale do São Francisco",
    originRegion: "Pernambuco",
    ingredients: ["Manga Palmer doce", "Gengibre orgânico ralado", "Pimenta-rosa brasileira", "Raspas de lima-da-pérsia"],
    dietary: ["vegano", "organico", "sem-lactose", "sem-gluten"],
    sensory: {
      sweetness: 4,
      acidity: 3,
      creaminess: 3,
      intensity: 4,
    },
    rating: 4.7,
    reviewsCount: 198,
    reviewsList: [
      {
        name: "Gabriel Siqueira",
        date: "há 3 dias",
        rating: 5,
        text: "A pimenta rosa e o gengibre criam uma experiência gastronômica surreal. Inesperado e perfeito.",
        color: "#FF6B35",
      },
      {
        name: "Juliana Castro",
        date: "há 2 semanas",
        rating: 4,
        text: "Refrescante com uma picância sutil no final que surpreende.",
        color: "#FFB800",
      },
    ],
    category: "frutas",
    badge: "Criação Autoral",
  },
  {
    id: 4,
    name: "Coco & Limão-Caviar",
    tagline: "Cremoso, cítrico, elegante",
    price: 24,
    color: "#00B4D8",
    textColor: "#FFFFFF",
    dark: true,
    description:
      "Leite de coco fresco prensado a frio com polpa artesanal e pérolas raras de limão-caviar que explodem frescor e acidez a cada colherada. Finalizado com um toque sutil de cardamomo verde moído.",
    origin: "Litoral Cearense",
    originRegion: "Ceará",
    ingredients: ["Leite de coco prensado a frio", "Polpa de coco fresco", "Pérolas de limão-caviar", "Sementes de cardamomo"],
    dietary: ["vegano", "sem-lactose", "sem-gluten", "artesanal"],
    sensory: {
      sweetness: 3,
      acidity: 4,
      creaminess: 5,
      intensity: 4,
    },
    rating: 4.9,
    reviewsCount: 445,
    reviewsList: [
      {
        name: "Camila Torres",
        date: "há 1 semana",
        rating: 5,
        text: "As pérolas de limão-caviar estourando na boca junto com o coco aveludado são uma obra de arte!",
        color: "#00B4D8",
      },
      {
        name: "Rodrigo Mendonça",
        date: "há 2 semanas",
        rating: 5,
        text: "O mais refinado de todos. Vale cada centavo pela qualidade dos ingredientes.",
        color: "#2DC653",
      },
    ],
    category: "especiais",
    badge: "Chef's Choice",
  },
  {
    id: 5,
    name: "Goiaba & Rosa",
    tagline: "Floral, doce, delicado",
    price: 19,
    color: "#E91E8C",
    textColor: "#FFFFFF",
    dark: false,
    description:
      "Goiaba vermelha cascão do interior paulista, lentamente cozida e combinada com água de rosas destilada artesanalmente e flocos de coco torrado na brasa. Lembra a nostalgia das tardes na casa da avó.",
    origin: "Valinhos & Circuito das Frutas",
    originRegion: "São Paulo",
    ingredients: ["Goiaba vermelha cascão", "Água de rosas de infusão botânica", "Flocos de coco tostado", "Açúcar demerara orgânico"],
    dietary: ["organico", "sem-gluten", "artesanal"],
    sensory: {
      sweetness: 4,
      acidity: 3,
      creaminess: 4,
      intensity: 3,
    },
    rating: 4.8,
    reviewsCount: 387,
    reviewsList: [
      {
        name: "Helena Matos",
        date: "há 3 dias",
        rating: 5,
        text: "Perfume floral suave e sabor inesquecível de goiaba madura de verdade.",
        color: "#E91E8C",
      },
      {
        name: "Thiago Pires",
        date: "há 6 dias",
        rating: 4,
        text: "Aroma maravilhoso! Muito macio e reconfortante.",
        color: "#3D1F6B",
      },
    ],
    category: "cremes",
  },
  {
    id: 6,
    name: "Cupuaçu & Baunilha",
    tagline: "Exótico, suave, surpreendente",
    price: 21,
    color: "#2DC653",
    textColor: "#FFFFFF",
    dark: true,
    description:
      "Cupuaçu agroflorestal da Amazônia paraense, com sua acidez aromática única harmonizada com fava de baunilha do Cerrado e cacau branco nativo. Uma explosão sensorial inesquecível da biodiversidade brasileira.",
    origin: "Tomé-Açu",
    originRegion: "Pará (Agrofloresta)",
    ingredients: ["Polpa pura de cupuaçu nativo", "Baunilha do Cerrado (Planaltina)", "Manteiga de cacau cru", "Creme de castanha de caju"],
    dietary: ["vegano", "organico", "sem-lactose", "sem-gluten"],
    sensory: {
      sweetness: 3,
      acidity: 4,
      creaminess: 4,
      intensity: 5,
    },
    rating: 4.6,
    reviewsCount: 143,
    reviewsList: [
      {
        name: "Renato Diniz",
        date: "há 1 semana",
        rating: 5,
        text: "Sabor riquíssimo e exótico. O cupuaçu com baunilha brasileira combina demais!",
        color: "#2DC653",
      },
    ],
    category: "especiais",
  },
];
