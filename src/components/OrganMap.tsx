"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowDown, Check, ScanLine } from "lucide-react";
import { organs } from "@/lib/site";

export const CONCERN_EVENT = "select-concern";

// Stylised front view of the digestive system. The patient's right side is on the viewer's left.
const shapes: Record<string, ReactNode> = {
  oesophagus: <path d="M150 18 C150 60 152 100 164 140" fill="none" strokeWidth="16" strokeLinecap="round" />,
  intestine: (
    <g transform="translate(0 14)">
      <path
        d="M104 372 V262 Q104 246 120 246 H226 Q242 246 242 262 V350 Q242 372 220 374 L176 376"
        fill="none"
        strokeWidth="24"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M140 280 C165 266 196 286 214 274 M214 274 C222 296 196 304 172 298 C148 292 134 304 140 320 C146 338 178 326 200 334 C218 340 214 356 196 356"
        fill="none"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </g>
  ),
  liver: (
    <path d="M52 132 C54 104 110 92 174 104 C204 110 214 126 204 140 C184 166 124 186 76 182 C56 176 50 154 52 132 Z" />
  ),
  gallbladder: <ellipse cx="128" cy="190" rx="11" ry="17" transform="rotate(-20 128 190)" />,
  stomach: (
    <path d="M164 136 C192 124 240 132 246 164 C252 202 220 230 186 224 C168 221 162 206 174 196 C194 190 204 176 196 162 C188 154 170 156 164 136 Z" />
  ),
  pancreas: (
    <path d="M128 228 C160 220 204 232 240 216 C248 224 238 238 224 240 C192 246 160 242 132 242 C122 240 120 232 128 228 Z" />
  ),
};

// Where the ultrasound rings centre for each organ (SVG user units).
const centres: Record<string, [number, number]> = {
  oesophagus: [156, 72],
  liver: [128, 142],
  gallbladder: [128, 190],
  stomach: [206, 176],
  pancreas: [186, 232],
  intestine: [174, 322],
};

// Draw order: large shapes first, small ones on top so every organ stays clickable.
const drawOrder = ["intestine", "liver", "stomach", "pancreas", "gallbladder", "oesophagus"];

export default function OrganMap() {
  const [active, setActive] = useState("liver");
  const organ = organs.find((o) => o.id === active)!;

  const bookFor = () => {
    window.dispatchEvent(new CustomEvent(CONCERN_EVENT, { detail: organ.name }));
    document.getElementById("book")?.scrollIntoView();
  };

  const onKey = (e: KeyboardEvent, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActive(id);
    }
  };

  return (
    <section id="conditions" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Where is the problem?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Choose the part of your digestive system that is troubling you to see the conditions
            Dr. Bansal treats there, and the tests that may help.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Choose an organ">
          {organs.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={o.id === active}
              onClick={() => setActive(o.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                o.id === active ? "bg-ink text-white" : "bg-mist text-ink hover:bg-mint"
              }`}
            >
              {o.name}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[var(--radius-blob)] bg-mist lg:col-span-5">
            <svg
              viewBox="0 0 300 410"
              className="mx-auto block h-[26rem] w-full max-w-sm py-6"
              role="group"
              aria-label="Digestive system diagram"
            >
              {/* faint torso outline */}
              <path
                d="M96 0 C96 30 70 40 40 52 C22 60 18 90 20 140 L26 400 H274 L280 140 C282 90 278 60 260 52 C230 40 204 30 204 0"
                fill="#fff"
                fillOpacity="0.55"
                stroke="#10272b"
                strokeOpacity="0.08"
                strokeWidth="2"
              />
              {/* Same ultrasound rings as the hero portrait, moving to the chosen organ. */}
              <g
                className="sweep pointer-events-none"
                style={{ transform: `translate(${centres[active][0]}px, ${centres[active][1]}px)` }}
                fill="none"
                stroke="#145a4a"
                strokeWidth="1.5"
                aria-hidden
              >
                <circle r="44" strokeOpacity="0.28" />
                <circle r="68" strokeOpacity="0.16" />
                <circle r="92" strokeOpacity="0.08" />
              </g>
              {drawOrder.map((id) => {
                const o = organs.find((x) => x.id === id)!;
                const on = id === active;
                const color = on ? "#145a4a" : "#b9d6c6";
                return (
                  <g
                    key={id}
                    className="organ"
                    role="button"
                    tabIndex={0}
                    aria-label={o.name}
                    aria-pressed={on}
                    onClick={() => setActive(id)}
                    onKeyDown={(e) => onKey(e, id)}
                    fill={color}
                    stroke={id === "oesophagus" || id === "intestine" ? color : "#fff"}
                    strokeWidth="2"
                  >
                    <g className="organ-shape">{shapes[id]}</g>
                  </g>
                );
              })}
            </svg>
            <p className="absolute bottom-4 left-5 text-xs text-ink-soft">Tap an organ</p>
          </div>

          <div
            className="on-dark flex flex-col rounded-[var(--radius-blob)] bg-ink p-7 text-white sm:p-10 lg:col-span-7"
            aria-live="polite"
          >
            <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {organ.name}
            </h3>
            <p className="mt-2 text-mint/80">{organ.what}</p>

            <div className="mt-8 grid gap-8 sm:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="text-sm text-mint/70">Conditions treated</p>
                <ul className="mt-3 space-y-3">
                  {organ.conditions.map((c) => (
                    <li key={c} className="flex gap-3">
                      <Check className="mt-0.5 size-5 shrink-0 text-marigold" aria-hidden />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm text-mint/70">Tests and procedures</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {organ.tests.map((t) => (
                    <li
                      key={t}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm"
                    >
                      <ScanLine className="size-3.5" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-4 pt-10">
              <button
                type="button"
                onClick={bookFor}
                className="press inline-flex items-center gap-2 rounded-full bg-marigold px-6 py-3.5 font-semibold text-ink hover:bg-[#f0b458]"
              >
                Book a consultation about this
                <ArrowDown className="size-4" aria-hidden />
              </button>
              <span className="text-sm text-mint/70">Not sure? Book anyway and describe your symptoms.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
