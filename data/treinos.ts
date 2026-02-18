export type Exercise = {
  name: string;
  sets: string;
  load: string;
  obs: string;
  isNew?: boolean;
};

export type Treino = {
  tag: string;
  tagColor?: string;
  weekday: string;
  time: string;
  name: string;
  cardio: string;
  cardioColor?: "green" | "yellow";
  exercises: Exercise[];
};

export const treinosData: Treino[] = [
  {
    tag: "A",
    weekday: "Terça-feira",
    time: "06:00–07:45",
    name: "Peito + Tríceps",
    cardio: "🚴 Bike 25 min em ritmo moderado (Zona 2)",
    exercises: [
      { name: "Supino Reto c/ Barra", sets: "4×12", load: "15 kg", obs: "Foco na contração do peitoral" },
      { name: "Supino Inclinado c/ Barra", sets: "4×12", load: "15 kg", obs: "Ângulo ~30–45°" },
      { name: "Cross Over Polia Alta", sets: "4×12", load: "3 kg", obs: "Amplitude máxima, cotovelo fixo" },
      { name: "Peck Deck", sets: "4×12", load: "30 kg", obs: "Isometria leve no fechamento" },
      { name: "Tríceps Invertido na Polia", sets: "4×12", load: "17,5 kg", obs: "Cotovelos fixos no corpo" },
      { name: "Tríceps Pulley", sets: "4×12", load: "17,5 kg", obs: "Extensão completa" },
      { name: "Tríceps Corda", sets: "4×12", load: "15 kg", obs: "Abrir as mãos no final" },
    ],
  },
  {
    tag: "B",
    weekday: "Quarta-feira",
    time: "06:00–07:45",
    name: "Costas + Bíceps",
    cardio: "🚴 Bike 25 min em ritmo moderado (Zona 2)",
    exercises: [
      { name: "Puxador Frontal Pronado", sets: "4×12", load: "30/35/40/45 kg", obs: "Retrair escápula no movimento" },
      { name: "Puxador Barra Supinado", sets: "4×12", load: "30–50 kg", obs: "Cotovelos puxados para o quadril" },
      { name: "Remada Cavalinho Fechado", sets: "4×12", load: "15/17/20 kg", obs: "Tronco estável, sem balanço" },
      { name: "Serrote (Remada Unilateral)", sets: "4×12", load: "16/18 kg", obs: "Cotovelo alto, rotação do tronco" },
      { name: "Remada Baixa na Polia", sets: "4×12", load: "40 kg", obs: "Puxar até o abdômen" },
      { name: "Rosca Direta na Barra", sets: "4×12", load: "20 kg", obs: "Sem balanço do tronco" },
      { name: "Rosca Alternada / Inclinada", sets: "4×12", load: "6/7/8/9 kg", obs: "Supinação total no topo" },
      { name: "Rosca Scott Máquina", sets: "4×12", load: "12/16 kg", obs: "Amplitude máxima" },
    ],
  },
  {
    tag: "C",
    tagColor: "#c084fc",
    weekday: "Quinta-feira",
    time: "18:00–19:00",
    name: "Corrida — Zona 2",
    cardio: "🏃 35–45 min + 10 min de alongamento",
    exercises: [
      { name: "Aquecimento: trote leve", sets: "5 min", load: "—", obs: "Ritmo bem suave" },
      { name: "Corrida Zona 2", sets: "30–35 min", load: "FC ~65–75% máx", obs: "Ritmo de conversação confortável" },
      { name: "Desaquecimento: caminhada", sets: "5 min", load: "—", obs: "Diminuir gradualmente" },
      { name: "Alongamento (foco MMII)", sets: "10 min", load: "—", obs: "Quadríceps, isquio, panturrilha" },
    ],
  },
  {
    tag: "D",
    weekday: "Sexta-feira",
    time: "06:00–07:45",
    name: "Pernas — Quadríceps + Glúteo",
    cardio: "🚶 Caminhada leve 15 min (recuperação ativa)",
    cardioColor: "yellow",
    exercises: [
      { name: "Agachamento Livre", sets: "4×12", load: "20/40/50 kg", obs: "Profundidade total, joelhos alinhados" },
      { name: "Leg Press Horizontal", sets: "4×12", load: "94/104/109 kg", obs: "Pés na largura dos ombros" },
      { name: "Cadeira Extensora", sets: "4×12", load: "65/75/80 kg", obs: "Isometria leve no topo" },
      { name: "Abdutora", sets: "4×12", load: "50/60 kg", obs: "Foco no glúteo médio" },
      { name: "Adutora", sets: "4×12", load: "50/60 kg", obs: "Movimento controlado" },
      { name: "Agachamento Búlgaro (Split Squat)", sets: "4×10", load: "Peso corporal", obs: "Estabilidade unilateral — simula a passada", isNew: true },
      { name: "Panturrilha em Pé", sets: "4×20", load: "Máquina", obs: "Amplitude total, pausa no topo" },
    ],
  },
  {
    tag: "E",
    weekday: "Sábado",
    time: "07:00–08:45",
    name: "Ombro + Trapézio",
    cardio: "🚴 Bike 25 min com tiros — 30s forte / 1 min moderado",
    exercises: [
      { name: "Elevação Frontal Alternada", sets: "4×12", load: "6/7/8/9 kg", obs: "Cotovelo levemente flexionado" },
      { name: "Elevação Lateral c/ Halter", sets: "4×12", load: "6/7/8/9 kg", obs: "Não ultrapassar a linha do ombro" },
      { name: "Desenvolvimento Arnold", sets: "4×12", load: "7/8/9/10 kg", obs: "Rotação completa do movimento" },
      { name: "Remada Alta na Polia", sets: "4×12", load: "15–30 kg", obs: "Cotovelos acima dos punhos" },
      { name: "Encolhimento c/ Halter", sets: "4×12", load: "20 kg", obs: "Amplitude total, pausa no topo" },
      { name: "Face Pull na Polia", sets: "3×15", load: "Leve", obs: "Saúde do manguito rotador", isNew: true },
    ],
  },
  {
    tag: "F",
    weekday: "Domingo",
    time: "07:00–08:45",
    name: "Pernas 2 — Posterior + Glúteo",
    cardio: "🚶 Caminhada leve 15 min (recuperação ativa)",
    cardioColor: "yellow",
    exercises: [
      { name: "Terra Romeno c/ Barra", sets: "4×10", load: "Iniciar 20 kg", obs: "Quadril para trás, costas retas", isNew: true },
      { name: "Cadeira Flexora", sets: "4×12", load: "65/75 kg", obs: "Isometria no encurtamento" },
      { name: "Stiff c/ Halter", sets: "3×12", load: "Iniciar 10 kg", obs: "Ênfase no isquiotibial", isNew: true },
      { name: "Afundo Caminhando c/ Halter", sets: "4×10", load: "Peso corporal", obs: "Estabilidade unilateral + glúteo funcional", isNew: true },
      { name: "Abdutora", sets: "3×15", load: "50/60 kg", obs: "Glúteo médio e mínimo" },
      { name: "Panturrilha em Pé", sets: "4×20", load: "Máquina", obs: "Amplitude total" },
    ],
  },
];

export const tipsData = [
  { bold: "Aquecimento:", text: " sempre faça 5–10 min de cardio leve e mobilidade antes de cada treino de musculação." },
  { bold: "Progressão de carga:", text: " tente aumentar o peso ou repetições a cada 1–2 semanas para garantir evolução." },
  { bold: "Nutrição:", text: " para perda de gordura, mantenha um déficit calórico moderado (200–400 kcal) sem cortar proteínas." },
  { bold: "Sono:", text: " 7–9 horas por noite são essenciais para recuperação muscular e perda de gordura." },
  { bold: "Hidratação:", text: " beba no mínimo 35 ml de água por kg de peso corporal ao dia." },
  { bold: "Zona 2:", text: " FC entre 65–75% da frequência cardíaca máxima (aprox. 220 − sua idade)." },
  { bold: "Novos exercícios", text: " (Terra Romeno, Stiff, Búlgaro, Afundo, Face Pull): comece sempre com carga leve para aprender o movimento com segurança." },
];
