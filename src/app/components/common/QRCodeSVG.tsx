import React from "react";

export function QRCodeSVG({ size = 160 }: { size?: number }) {
  const CELLS = 21;

  const isFinder = (c: number, r: number): boolean => {
    const hit = (dc: number, dr: number) => {
      const lc = c - dc;
      const lr = r - dr;
      if (lc < 0 || lc > 6 || lr < 0 || lr > 6) return false;
      const border = lc === 0 || lc === 6 || lr === 0 || lr === 6;
      const center = lc >= 2 && lc <= 4 && lr >= 2 && lr <= 4;
      return border || center;
    };
    return hit(0, 0) || hit(14, 0) || hit(0, 14);
  };

  const isSeparator = (c: number, r: number) =>
    (c === 7 && r <= 7) ||
    (r === 7 && c <= 7) ||
    (c === 7 && r >= 14) ||
    (r === 7 && c >= 14) ||
    (c === 13 && r <= 7) ||
    (r === 7 && c >= 13);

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
