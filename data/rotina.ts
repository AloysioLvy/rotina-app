export type Badge = {
  label: string;
  type: "muscu" | "cardio" | "ingles" | "rest" | "corrida" | "work";
};

export type TimelineItem = {
  time: string;
  title: string;
  desc: string;
  color?: "blue" | "yellow" | "red" | "purple";
};

export type DayRotina = {
  num: string;
  weekday: string;
  title: string;
  badges: Badge[];
  accentColor: string;
  timeline: TimelineItem[];
  note?: string;
};

export const rotinaData: DayRotina[] = [
  {
    num: "01",
    weekday: "Segunda-feira",
    title: "Descanso + Inglês",
    accentColor: "#3d4460",
    badges: [
      { label: "🗣 Inglês 08:00–09:00", type: "ingles" },
      { label: "😴 Descanso ativo", type: "rest" },
      { label: "💼 Trabalho", type: "work" },
    ],
    timeline: [
      { time: "08:00 – 09:00", title: "Aula de Inglês", desc: "1h — ocupa toda a janela matinal de treino", color: "yellow" },
      { time: "09:00 – 17:30", title: "Trabalho", desc: "Expediente completo", color: "blue" },
      { time: "Noite", title: "Descanso ativo (opcional)", desc: "Alongamento leve ou caminhada curta" },
    ],
    note: "💡 Por que descanso? O inglês consome exatamente a janela disponível antes do trabalho. Com 6 treinos nos outros dias, esta folga só favorece a recuperação muscular.",
  },
  {
    num: "02",
    weekday: "Terça-feira",
    title: "Treino A — Peito + Tríceps",
    accentColor: "#4f9eff",
    badges: [
      { label: "🏋️ Musculação 06:00", type: "muscu" },
      { label: "🚴 Bike 25 min", type: "cardio" },
      { label: "💼 Trabalho", type: "work" },
    ],
    timeline: [
      { time: "06:00 – 07:45", title: "Treino A + Bike", desc: "Peito + Tríceps (60 min) → Bike Zona 2 (25 min)", color: "blue" },
      { time: "07:45 – 09:00", title: "Higiene + Deslocamento", desc: "Banho, café da manhã e preparação" },
      { time: "09:00 – 17:30", title: "Trabalho", desc: "Expediente completo", color: "blue" },
    ],
  },
  {
    num: "03",
    weekday: "Quarta-feira",
    title: "Treino B — Costas + Bíceps",
    accentColor: "#4f9eff",
    badges: [
      { label: "🏋️ Musculação 06:00", type: "muscu" },
      { label: "🚴 Bike 25 min", type: "cardio" },
      { label: "💼 Trabalho", type: "work" },
    ],
    timeline: [
      { time: "06:00 – 07:45", title: "Treino B + Bike", desc: "Costas + Bíceps (60 min) → Bike Zona 2 (25 min)", color: "blue" },
      { time: "07:45 – 09:00", title: "Higiene + Deslocamento", desc: "Banho, café da manhã e preparação" },
      { time: "09:00 – 17:30", title: "Trabalho", desc: "Expediente completo", color: "blue" },
    ],
  },
  {
    num: "04",
    weekday: "Quinta-feira",
    title: "Inglês + Corrida noturna",
    accentColor: "#c084fc",
    badges: [
      { label: "🗣 Inglês 08:00–09:00", type: "ingles" },
      { label: "🏃 Corrida 18:00", type: "corrida" },
      { label: "💼 Trabalho", type: "work" },
    ],
    timeline: [
      { time: "08:00 – 09:00", title: "Aula de Inglês", desc: "1h — impede treino matinal", color: "yellow" },
      { time: "09:00 – 17:30", title: "Trabalho", desc: "Expediente completo", color: "blue" },
      { time: "18:00 – 19:00", title: "Corrida — Zona 2", desc: "35–45 min + 10 min alongamento | FC ~65–75% máx", color: "purple" },
    ],
    note: "💡 Por que à noite? A corrida não exige academia e é a atividade mais flexível. Terminando até 19:30 não compromete o sono. Único dia fora da rotina matinal.",
  },
  {
    num: "05",
    weekday: "Sexta-feira",
    title: "Treino C — Pernas (Quad + Glúteo)",
    accentColor: "#4f9eff",
    badges: [
      { label: "🏋️ Musculação 06:00", type: "muscu" },
      { label: "🚶 Caminhada 15 min", type: "cardio" },
      { label: "💼 Trabalho", type: "work" },
    ],
    timeline: [
      { time: "06:00 – 07:45", title: "Treino C + Caminhada", desc: "Pernas Quad/Glúteo (70 min) → Caminhada recuperativa (15 min)", color: "blue" },
      { time: "07:45 – 09:00", title: "Higiene + Deslocamento", desc: "Banho, café da manhã e preparação" },
      { time: "09:00 – 17:30", title: "Trabalho", desc: "Expediente completo", color: "blue" },
    ],
  },
  {
    num: "06",
    weekday: "Sábado",
    title: "Treino D — Ombro + Trapézio",
    accentColor: "#5ce6b0",
    badges: [
      { label: "🏋️ Musculação 07:00", type: "muscu" },
      { label: "🚴 Bike c/ tiros", type: "cardio" },
    ],
    timeline: [
      { time: "07:00 – 08:45", title: "Treino D + Bike", desc: "Ombro + Trapézio (60 min) → Bike com tiros: 30s forte / 1 min moderado (25 min)", color: "blue" },
      { time: "Manhã livre", title: "Sem compromisso fixo", desc: "Aproveite — recuperação também é treino" },
    ],
    note: "💡 Horário flexível: Sem trabalho, você pode começar entre 07:00 e 09:00 conforme a disposição do dia.",
  },
  {
    num: "07",
    weekday: "Domingo",
    title: "Treino E — Pernas 2 (Posterior)",
    accentColor: "#5ce6b0",
    badges: [
      { label: "🏋️ Musculação 07:00", type: "muscu" },
      { label: "🚶 Caminhada 15 min", type: "cardio" },
    ],
    timeline: [
      { time: "07:00 – 08:45", title: "Treino E + Caminhada", desc: "Posterior + Glúteo (70 min) → Caminhada leve recuperativa (15 min)", color: "blue" },
      { time: "Manhã livre", title: "Descanso completo", desc: "Se sentir fadiga acumulada, substitua por mobilidade e alongamento" },
    ],
    note: "⚠️ Atenção: Se ao longo das semanas sentir fadiga acumulada, este é o dia ideal para substituir o treino por descanso total — sem culpa.",
  },
];

export const statsData = [
  { color: "#4f9eff", count: "6x", label: "Treinos / semana" },
  { color: "#5ce6b0", count: "4x", label: "Sessões de cardio" },
  { color: "#ffd166", count: "2x", label: "Aulas de inglês" },
  { color: "#c084fc", count: "2x", label: "Corridas / semana" },
  { color: "#3d4460", count: "1x", label: "Descanso semanal" },
];

export const weekStrip = [
  { abbr: "Seg", color: "#3d4460", dim: true },
  { abbr: "Ter", color: "#4f9eff", dim: false },
  { abbr: "Qua", color: "#4f9eff", dim: false },
  { abbr: "Qui", color: "#c084fc", dim: false },
  { abbr: "Sex", color: "#4f9eff", dim: false },
  { abbr: "Sáb", color: "#5ce6b0", dim: false },
  { abbr: "Dom", color: "#5ce6b0", dim: false },
];
