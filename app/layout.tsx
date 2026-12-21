import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mostrador | Salteñería",
  description: "Proyecto guiado de Claude Code, sesión 5.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body className="bg-neutral-950 text-neutral-100 antialiased">{children}</body></html>;
}
