import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BL-Reader | IA Agentique pour l'Audit Transport",
  description:
    "BL-Reader detecte automatiquement les ecarts entre vos bons de livraison et vos factures transporteurs. Recuperez jusqu'a 3% de votre budget logistique.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <body className="min-h-screen bg-slate-950">{children}</body>
    </html>
  );
}
