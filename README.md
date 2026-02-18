# 🏋️ Rotina App

App de planejamento semanal de treinos, construído com **Next.js 14**, **TypeScript** e **Tailwind CSS**.

## 🚀 Como rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Abrir no browser
# http://localhost:3000
```

## 📁 Estrutura

```
rotina-app/
├── app/
│   ├── globals.css       # Estilos globais + Google Fonts
│   ├── layout.tsx        # Layout raiz
│   └── page.tsx          # Página principal com navegação por abas
├── components/
│   ├── DayCard.tsx       # Card expansível para cada dia da rotina
│   └── TrainCard.tsx     # Card expansível para cada treino
├── data/
│   ├── rotina.ts         # Dados da rotina semanal
│   └── treinos.ts        # Dados dos exercícios e treinos
└── ...config files
```

## 🔧 Personalizando

- **Alterar exercícios:** edite `data/treinos.ts`
- **Alterar horários/dias:** edite `data/rotina.ts`
- **Adicionar novos treinos:** adicione um item ao array `treinosData`

## 📱 Responsivo

- **Mobile:** bottom tab bar fixo estilo app nativo, exercícios em cards empilhados
- **Desktop:** top nav, exercícios em tabela
