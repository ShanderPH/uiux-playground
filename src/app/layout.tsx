import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "UI/UX Playground · beUI Component Check",
  description: "Frontend playground for testing beUI components, prototypes and theming.",
};

/**
 * Restores palette + radius before paint so presets never flash.
 * Theme (light/dark) is handled by next-themes' own inline script.
 */
const presetScript = `try{var d=document.documentElement,p=localStorage.getItem("playground:palette"),r=localStorage.getItem("playground:radius");if(p&&p!=="ember")d.dataset.palette=p;if(r&&r!=="default")d.dataset.radius=r}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: presetScript }} />
      </head>
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
