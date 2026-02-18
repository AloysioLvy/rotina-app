"use client";

import { useState } from "react";
import { Treino } from "@/data/treinos";

export default function TrainCard({ treino }: { treino: Treino }) {
  const [open, setOpen] = useState(false);

  const cardioStyle =
    treino.cardioColor === "yellow"
      ? "text-[#ffd166] border-[#ffd16633] bg-[#ffd16608]"
      : "text-[#5ce6b0] border-[#5ce6b033] bg-[#5ce6b008]";

  return (
    <div className="rounded-2xl overflow-hidden border border-[#252a3a] bg-[#151820]">
      <button
        className="w-full text-left flex items-center gap-3 px-4 py-4 hover:bg-[#1c2030] transition-colors sm:px-5 sm:gap-4"
        onClick={() => setOpen(!open)}
      >
        <span
          className="leading-none flex-shrink-0 min-w-[40px] sm:min-w-[50px]"
          style={{
            fontSize: "clamp(28px,5vw,38px)",
            fontFamily: "'Bebas Neue', sans-serif",
            color: treino.tagColor ?? "#3d4460",
          }}
        >
          {treino.tag}
        </span>

        <div className="flex-1 min-w-0 text-left">
          <p className="text-[9px] sm:text-[10px] tracking-widest uppercase text-[#6b7494] mb-0.5" style={{ fontFamily: "DM Mono, monospace" }}>
            {treino.weekday} · {treino.time}
          </p>
          <p className="font-semibold text-[15px] sm:text-[17px] text-[#e8ecf4] mb-0.5">{treino.name}</p>
          <p className="text-[11px] text-[#5ce6b0]" style={{ fontFamily: "DM Mono, monospace" }}>
            {treino.cardio}
          </p>
        </div>

        <span
          className="text-[#3d4460] text-sm transition-transform inline-block flex-shrink-0"
          style={{ transform: open ? "rotate(180deg)" : "none" }}
        >
          ▾
        </span>
      </button>

      {open && (
        <div className="border-t border-[#252a3a] px-4 pb-5 pt-3 sm:px-5">
          {/* Cardio box */}
          <div className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[12px] sm:text-[13px] border mb-3 ${cardioStyle}`}>
            {treino.cardio}
          </div>

          {/* Exercises — table on desktop, cards on mobile */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr>
                  {["Exercício", "Séries", "Carga Ref.", "Observações"].map((h) => (
                    <th
                      key={h}
                      className="text-left text-[10px] tracking-wider uppercase text-[#6b7494] pb-2 px-3 border-b border-[#252a3a]"
                      style={{ fontFamily: "DM Mono, monospace" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {treino.exercises.map((ex, i) => (
                  <tr key={i} className={i % 2 === 1 ? "bg-[#1c2030]/60" : ""}>
                    <td className="px-3 py-2.5 font-medium text-[#e8ecf4] align-top">
                      {ex.name}
                      {ex.isNew && (
                        <span className="ml-2 text-[9px] px-1.5 py-0.5 rounded bg-[#5ce6b012] text-[#5ce6b0] border border-[#5ce6b033]" style={{ fontFamily: "DM Mono, monospace" }}>
                          NOVO
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-[#4f9eff] align-top whitespace-nowrap" style={{ fontFamily: "DM Mono, monospace" }}>{ex.sets}</td>
                    <td className="px-3 py-2.5 text-[#6b7494] text-[12px] align-top">{ex.load}</td>
                    <td className="px-3 py-2.5 text-[#6b7494] text-[12px] italic align-top">{ex.obs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="flex flex-col gap-2 sm:hidden mt-1">
            {treino.exercises.map((ex, i) => (
              <div key={i} className="rounded-xl bg-[#1c2030] px-3 py-2.5 grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5">
                <p className="font-medium text-[13px] text-[#e8ecf4]">
                  {ex.name}
                  {ex.isNew && (
                    <span className="ml-2 text-[9px] px-1.5 py-0.5 rounded bg-[#5ce6b012] text-[#5ce6b0] border border-[#5ce6b033]" style={{ fontFamily: "DM Mono, monospace" }}>
                      NOVO
                    </span>
                  )}
                </p>
                <p className="text-[13px] text-[#4f9eff] text-right" style={{ fontFamily: "DM Mono, monospace" }}>{ex.sets}</p>
                <p className="text-[11px] text-[#6b7494] col-span-2">{ex.load} · <span className="italic">{ex.obs}</span></p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
