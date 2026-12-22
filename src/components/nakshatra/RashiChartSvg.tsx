"use client";
import { useState } from "react";
import { RASHIS, type AstroLang } from "@/lib/nakshatra-data";

// Fixed South Indian 4x4 outer ring positions for Rashis 0..11 (Mesha=0 .. Meena=11)
const SOUTH_POS: Record<number, { col: number; row: number }> = {
  11: { col: 0, row: 0 }, // Meena
  0: { col: 1, row: 0 },  // Mesha
  1: { col: 2, row: 0 },  // Vrishabha
  2: { col: 3, row: 0 },  // Mithuna
  3: { col: 3, row: 1 },  // Karka
  4: { col: 3, row: 2 },  // Simha
  5: { col: 3, row: 3 },  // Kanya
  6: { col: 2, row: 3 },  // Tula
  7: { col: 1, row: 3 },  // Vrishchika
  8: { col: 0, row: 3 },  // Dhanu
  9: { col: 0, row: 2 },  // Makara
  10: { col: 0, row: 1 }, // Kumbha
};

// North Indian Diamond chart house label centers (Chandra Lagna: Moon placed in House 1 at top!)
const NORTH_HOUSE_CENTERS: { x: number; y: number }[] = [
  { x: 180, y: 82 },  // House 1 (Top diamond — Chandra Lagna / Moon!)
  { x: 96, y: 42 },   // House 2
  { x: 44, y: 98 },   // House 3
  { x: 102, y: 180 }, // House 4
  { x: 44, y: 262 },  // House 5
  { x: 96, y: 318 },  // House 6
  { x: 180, y: 278 }, // House 7
  { x: 264, y: 318 }, // House 8
  { x: 316, y: 262 }, // House 9
  { x: 258, y: 180 }, // House 10
  { x: 316, y: 98 },  // House 11
  { x: 264, y: 42 },  // House 12
];

export default function RashiChartSvg({
  rashiIndex,
  degreeInRashi,
  nakshatraName,
  pada,
  lang = "en",
}: {
  rashiIndex: number;
  degreeInRashi: string;
  nakshatraName: string;
  pada: number;
  lang?: AstroLang;
}) {
  const [style, setStyle] = useState<"south" | "north">("south");
  const isTe = lang === "te";
  const rashi = RASHIS[rashiIndex];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-theme-text">
            {isTe ? "జన్మ రాశి చక్రం (చంద్రుడు)" : "Visual Rashi Chart (Moon Placement)"}
          </h3>
          <p className="text-xs text-theme-muted">
            {isTe
              ? "చంద్ర లగ్న / జన్మ రాశి స్థితి — దక్షిణ & ఉత్తర భారత శైలి"
              : "Toggle between South Indian (fixed-sign square) and North Indian (diamond) charts"}
          </p>
        </div>

        <div className="inline-flex rounded-full bg-theme-bg border border-theme-border p-1 text-xs">
          <button
            type="button"
            onClick={() => setStyle("south")}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all ${
              style === "south"
                ? "bg-theme-accent text-theme-accent-text shadow-sm"
                : "text-theme-text hover:text-theme-accent"
            }`}
          >
            {isTe ? "దక్షిణ భారత" : "South Indian"}
          </button>
          <button
            type="button"
            onClick={() => setStyle("north")}
            className={`px-3.5 py-1.5 rounded-full font-bold transition-all ${
              style === "north"
                ? "bg-theme-accent text-theme-accent-text shadow-sm"
                : "text-theme-text hover:text-theme-accent"
            }`}
          >
            {isTe ? "ఉత్తర భారత" : "North Indian"}
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        {style === "south" ? (
          <svg
            viewBox="0 0 360 360"
            className="w-full max-w-[360px] rounded-2xl border-2 border-theme-accent-secondary shadow-md bg-theme-bg"
            role="img"
            aria-label={`South Indian Rashi Chart showing Moon in ${rashi.name}`}
          >
            {/* Outer cells */}
            {RASHIS.map((r) => {
              const pos = SOUTH_POS[r.index];
              const x = pos.col * 90;
              const y = pos.row * 90;
              const isMoonHere = r.index === rashiIndex;
              return (
                <g key={r.index}>
                  <rect
                    x={x}
                    y={y}
                    width={90}
                    height={90}
                    fill={isMoonHere ? "var(--accent)" : "var(--surface)"}
                    fillOpacity={isMoonHere ? 0.18 : 1}
                    stroke="var(--border)"
                    strokeWidth={1.5}
                  />
                  {isMoonHere && (
                    <rect
                      x={x + 2}
                      y={y + 2}
                      width={86}
                      height={86}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth={2.5}
                    />
                  )}
                  <text
                    x={x + 8}
                    y={y + 18}
                    fontSize={10}
                    fill="var(--muted)"
                    fontWeight={600}
                  >
                    {r.icon} {isTe ? r.telugu.split(" ")[0] : r.name}
                  </text>
                  {isMoonHere && (
                    <>
                      <text
                        x={x + 45}
                        y={y + 52}
                        textAnchor="middle"
                        fontSize={14}
                        fill="var(--accent)"
                        fontWeight={800}
                      >
                        {isTe ? "చంద్ర (Mo)" : "Moon (Mo)"}
                      </text>
                      <text
                        x={x + 45}
                        y={y + 70}
                        textAnchor="middle"
                        fontSize={10}
                        fill="var(--text)"
                        fontWeight={600}
                      >
                        {degreeInRashi}
                      </text>
                    </>
                  )}
                </g>
              );
            })}

            {/* Center panel */}
            <rect
              x={90}
              y={90}
              width={180}
              height={180}
              fill="var(--bg)"
              stroke="var(--accent-secondary)"
              strokeWidth={1.5}
            />
            <text x={180} y={145} textAnchor="middle" fontSize={22} fill="var(--accent-secondary)">
              ॐ
            </text>
            <text x={180} y={172} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">
              {isTe ? "జన్మ రాశి చక్రం" : "Rashi Chart"}
            </text>
            <text x={180} y={194} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--accent)">
              {rashi.icon} {isTe ? rashi.telugu : `${rashi.name} (${rashi.english})`}
            </text>
            <text x={180} y={214} textAnchor="middle" fontSize={10.5} fill="var(--muted)">
              {nakshatraName} · {isTe ? `పాదం ${pada}` : `Pada ${pada}`}
            </text>
            <text x={180} y={232} textAnchor="middle" fontSize={10} fill="var(--muted)">
              {isTe ? "దక్షిణ భారత శైలి" : "South Indian Style"}
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 360 360"
            className="w-full max-w-[360px] rounded-2xl border-2 border-theme-accent-secondary shadow-md bg-theme-surface"
            role="img"
            aria-label={`North Indian Rashi Chart showing Moon in House 1 (${rashi.name})`}
          >
            {/* Outer box */}
            <rect x={4} y={4} width={352} height={352} fill="var(--surface)" stroke="var(--accent-secondary)" strokeWidth={2} />
            {/* Diagonals */}
            <line x1={4} y1={4} x2={356} y2={356} stroke="var(--border)" strokeWidth={1.8} />
            <line x1={356} y1={4} x2={4} y2={356} stroke="var(--border)" strokeWidth={1.8} />
            {/* Inner Diamond */}
            <polygon
              points="180,4 356,180 180,356 4,180"
              fill="none"
              stroke="var(--accent-secondary)"
              strokeWidth={1.8}
            />
            {/* Highlight House 1 (Top diamond = Moon / Chandra Lagna) */}
            <polygon
              points="180,4 268,92 180,180 92,92"
              fill="var(--accent)"
              fillOpacity={0.14}
              stroke="var(--accent)"
              strokeWidth={2}
            />

            {/* House Numbers (Rashi numbers 1..12 starting at user's Janma Rashi in House 1) */}
            {NORTH_HOUSE_CENTERS.map((pt, houseIdx) => {
              const signNum = ((rashiIndex + houseIdx) % 12) + 1;
              const isMoonHouse = houseIdx === 0;
              return (
                <g key={houseIdx}>
                  <text
                    x={pt.x}
                    y={isMoonHouse ? pt.y - 16 : pt.y + 4}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={700}
                    fill={isMoonHouse ? "var(--accent)" : "var(--muted)"}
                  >
                    {signNum}
                  </text>
                  {isMoonHouse && (
                    <>
                      <text
                        x={pt.x}
                        y={pt.y + 4}
                        textAnchor="middle"
                        fontSize={12}
                        fontWeight={800}
                        fill="var(--accent)"
                      >
                        {isTe ? "చంద్ర (Mo)" : "Moon (Mo)"}
                      </text>
                      <text
                        x={pt.x}
                        y={pt.y + 20}
                        textAnchor="middle"
                        fontSize={9.5}
                        fontWeight={600}
                        fill="var(--text)"
                      >
                        {rashi.name} · {degreeInRashi}
                      </text>
                    </>
                  )}
                </g>
              );
            })}
            <text x={180} y={346} textAnchor="middle" fontSize={9.5} fill="var(--muted)">
              {isTe ? "ఉత్తర భారత శైలి (చంద్ర లగ్నం)" : "North Indian Style (Chandra Lagna)"}
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
