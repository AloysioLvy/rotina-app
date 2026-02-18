"use client";

import { useState } from "react";
import { DayRotina } from "@/data/rotina";

const badgeClass: Record<string, string> = {
  muscu:   "text-[#4f9eff]  border-[#4f9eff33]  bg-[#4f9eff12]",
  cardio:  "text-[#5ce6b0]  border-[#5ce6b033]  bg-[#5ce6b012]",
  ingles:  "text-[#ffd166]  border-[#ffd16633]  bg-[#ffd16612]",
  rest:    "text-[#6b7494]  border-[#252a3a]",
  corrida: "text-[#c084fc]  border-[#c084fc33]  bg-[#c084fc12]",
  work:    "text-[#ff6b6b]  border-[#ff6b6b33]  bg-[#ff6b6b12]",
};

const dotClass: Record<string, string> = {
  blue:   "bg-[#4f9eff]",
  yellow: "bg-[#ffd166]",
  red:    "bg-[#ff6b6b]",
  purple: "bg-[#c084fc]",
};

export default function DayCard({ day }: { day: DayRotina }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl overflow-hidden border border-[#252a3a] bg-[#151820]">
      <button
        className="w-full text-left grid gap-3 px-4 py-4 hover:bg-[#1c2030] transition-colors sm:px-5"
        style={{ gridTemplateColumns: "46px 1fr auto" }}
        onClick={() => setOpen(!open)}
      >
        <span
          className="leading-none transition-colors"
          style={{
            fontSize: "clamp(28px,5vw,44px)",
            fontFamily: "'Bebas Neue', sans-serif",
            color: open ? "#6b7494" : "#3d4460",
          }}
        >
          {day.num}
        </span>

        <div className="text-left min-w-0">
          <p className="text-[10px] tracking-widest uppercase mb-1 text-[#6b7494]" style={{ fontFamily: "DM Mono, monospace" }}>
            {day.weekday}
          </p>
          <p className="font-semibold text-[15px] sm:text-[17px] text-[#e8ecf4] mb-1.5">{day.title}</p>
          <div className="flex flex-wrap gap-1.5">
            {day.badges.map((b) => (
              <span key={b.label} className={`text-[10px] px-2 py-0.5 rounded-full border ${badgeClass[b.type]}`} style={{ fontFamily: "DM Mono, monospace" }}>
                {b.label}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-1 h-9 rounded-full" style={{ backgroundColor: day.accentColor }} />
          <span className="text-[#3d4460] text-sm transition-transform inline-block" style={{ transform: open ? "rotate(180deg)" : "none" }}>▾</span>
        </div>
      </button>

      {open && (
        <div className="border-t border-[#252a3a] px-4 pb-5 pt-1 sm:px-5">
          <div className="relative mt-4 pl-5 border-l border-[#252a3a]" style={{ marginLeft: "6px" }}>
            {day.timeline.map((item, i) => (
              <div key={i} className="relative mb-3 last:mb-0">
                <div className={`absolute w-[7px] h-[7px] rounded-full border-2 border-[#0d0f14] top-[5px] -left-[18px] ${item.color ? dotClass[item.color] : "bg-[#252a3a]"}`} />
                <p className="text-[10px] text-[#5ce6b0] mb-0.5" style={{ fontFamily: "DM Mono, monospace" }}>{item.time}</p>
                <p className="font-medium text-[13px] text-[#e8ecf4]">{item.title}</p>
                <p className="text-[12px] text-[#6b7494] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          {day.note && (
            <p className="mt-3 rounded-xl px-4 py-3 text-[12px] leading-relaxed text-[#6b7494] bg-[#1c2030] border border-[#252a3a]">
              <span className="text-[#ffd166]">{day.note.slice(0, day.note.indexOf(" ", 3))} </span>
              {day.note.slice(day.note.indexOf(" ", 3) + 1)}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
