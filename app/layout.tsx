import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minha Rotina & Treinos",
  description: "Planejamento semanal de treinos e rotina",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
