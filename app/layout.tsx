import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LogiTrack - Control Operativo B2B",
  description: "Plataforma B2B de control operativo para empresas de logística y última milla",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
