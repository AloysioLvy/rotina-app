"use client";

import { useState } from "react";
import DayCard from "@/components/DayCard";
import TrainCard from "@/components/TrainCard";
import { rotinaData, statsData, weekStrip } from "@/data/rotina";
import { treinosData, tipsData } from "@/data/treinos";

type Tab = "rotina" | "treinos";

export default function Home() {
  const [tab, setTab] = useState<Tab>("rotina");

  return (
    <div className="min-h-screen bg-[#0d0f14] text-[#e8ecf4]" style={{ fontFamily: "DM Sans, sans-serif" }}>

      {/* ── Nav (sticky top on desktop, fixed bottom on mobile) ── */}
      <nav className="
        fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t border-[#252a3a] bg-[#0d0f14]/95 backdrop-blur
        sm:sticky sm:top-0 sm:bottom-auto sm:border-t-0 sm:border-b sm:justify-start sm:gap-1 sm:px-6
      ">
        {/* Brand — desktop only */}
        <span
          className="hidden sm:block text-[#5ce6b0] text-[22px] tracking-widest mr-6 self-center"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          ROTINA
        </span>

        {(["rotina", "treinos"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`
              flex flex-col items-center justify-center gap-1 py-2.5 pb-3 text-[10px] tracking-wider uppercase flex-1
              sm:flex-none sm:flex-row sm:gap-2 sm:py-4 sm:px-4 sm:text-[11px] sm:border-b-2
              transition-colors
              ${tab === t
                ? "text-[#5ce6b0] border-t-2 border-[#5ce6b0] sm:border-t-0 sm:border-b-[#5ce6b0]"
                : "text-[#6b7494] border-t-2 border-transparent sm:border-t-0 sm:border-b-transparent"}
            `}
            style={{ fontFamily: "DM Mono, monospace" }}
          >
            <span className="text-base sm:text-sm">{t === "rotina" ? "📅" : "🏋️"}</span>
            <span>{t === "rotina" ? "Rotina" : "Treinos"}</span>
          </button>
        ))}
      </nav>

      {/* ── Pages ── */}
      <main className="max-w-[960px] mx-auto px-4 pt-8 pb-28 sm:pb-12 sm:px-6">

        {/* ── ROTINA ── */}
        {tab === "rotina" && (
          <div>
            <div className="mb-10">
              <p className="text-[11px] text-[#5ce6b0] tracking-[3px] uppercase mb-3" style={{ fontFamily: "DM Mono, monospace" }}>◆ planejamento semanal</p>
              <h1 className="leading-[0.9] tracking-wide mb-5" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px,8vw,80px)" }}>
                MINHA<br /><span className="text-[#5ce6b0]">ROTINA</span>
              </h1>
              <div className="flex flex-wrap gap-2">
                {[
                  ["Trabalho", "09:00 – 17:30"],
                  ["Inglês", "2x / semana"],
                  ["Treino", "6x / semana"],
                  ["Foco", "Perda de gordura"],
                ].map(([k, v]) => (
                  <span key={k} className="text-[11px] px-3 py-1 rounded-full bg-[#151820] border border-[#252a3a] text-[#6b7494]" style={{ fontFamily: "DM Mono, monospace" }}>
                    {k} <span className="text-[#ffd166]">{v}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Week strip */}
            <div className="grid grid-cols-7 gap-1.5 mb-10">
              {weekStrip.map((w) => (
                <div key={w.abbr} className={`bg-[#151820] border border-[#252a3a] rounded-xl py-2.5 text-center ${w.dim ? "opacity-40" : ""}`}>
                  <p className="text-[9px] tracking-wider uppercase text-[#6b7494] mb-2" style={{ fontFamily: "DM Mono, monospace" }}>{w.abbr}</p>
                  <div className="w-2 h-2 rounded-full mx-auto" style={{ backgroundColor: w.color }} />
                </div>
              ))}
            </div>

            {/* Day cards */}
            <div className="flex flex-col gap-3">
              {rotinaData.map((day) => <DayCard key={day.num} day={day} />)}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-12">
              {statsData.map((s) => (
                <div key={s.label} className="bg-[#151820] border border-[#252a3a] rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <div>
                    <p className="text-[18px] text-[#e8ecf4]" style={{ fontFamily: "DM Mono, monospace" }}>{s.count}</p>
                    <p className="text-[11px] text-[#6b7494]">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TREINOS ── */}
        {tab === "treinos" && (
          <div>
            <div className="mb-10">
              <p className="text-[11px] text-[#5ce6b0] tracking-[3px] uppercase mb-3" style={{ fontFamily: "DM Mono, monospace" }}>◆ detalhamento de exercícios</p>
              <h1 className="leading-[0.9] tracking-wide mb-5" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px,8vw,80px)" }}>
                MEUS<br /><span className="text-[#5ce6b0]">TREINOS</span>
              </h1>
              <div className="flex flex-wrap gap-2">
                {[["Divisão", "ABCDEF"], ["Ênfase", "Pernas + Corrida"], ["Cargas", "Referência anterior"]].map(([k, v]) => (
                  <span key={k} className="text-[11px] px-3 py-1 rounded-full bg-[#151820] border border-[#252a3a] text-[#6b7494]" style={{ fontFamily: "DM Mono, monospace" }}>
                    {k} <span className="text-[#ffd166]">{v}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {treinosData.map((t) => <TrainCard key={t.tag} treino={t} />)}
            </div>

            {/* Tips */}
            <div className="mt-12 bg-[#151820] border border-[#252a3a] rounded-2xl p-5 sm:p-6">
              <h2 className="text-[#ffd166] mb-5 tracking-wide" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "24px" }}>
                📝 DICAS GERAIS
              </h2>
              <div className="flex flex-col gap-3">
                {tipsData.map((tip, i) => (
                  <p key={i} className="flex gap-2.5 text-[12px] sm:text-[13px] leading-relaxed text-[#6b7494]">
                    <span className="text-[#ffd166] flex-shrink-0 mt-0.5 text-[8px]">◆</span>
                    <span><span className="text-[#e8ecf4] font-semibold">{tip.bold}</span>{tip.text}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
