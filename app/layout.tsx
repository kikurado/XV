import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lesly Naomi | Mis XV años",
  description:
    "Invitación a los XV años de Lesly Naomi Vargas Duque — 22 de agosto de 2026.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
