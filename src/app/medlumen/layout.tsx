import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import { cn } from "@/lib/utils";
import "@/styles/medlumen.css";
import "./medlumen-pages.css";

const heading = Newsreader({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal"],
  axes: ["opsz"],
  variable: "--font-heading",
  fallback: ["Georgia", "serif"],
});
const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  fallback: ["system-ui", "sans-serif"],
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  title: { default: "MedLumen — Estudo para residência médica", template: "%s · MedLumen" },
  description:
    "Protótipo MedLumen: veja o que mais cai na sua prova de residência, pratique com questões e revise seus erros no momento certo.",
};

export default function MedLumenLayout({ children }: { children: ReactNode }) {
  return (
    <div className={cn("medlumen ml-root", heading.variable, sans.variable, mono.variable)}>
      {children}
    </div>
  );
}
