"use client";

import { ThemeToggle } from "@/components/motion/theme-toggle";
import { cn } from "@/lib/utils";

/** beUI ThemeToggle with the PT-BR labels from the spec and a 44 px target. */
export function ThemeSwitch({ className }: { className?: string }) {
  return (
    <ThemeToggle
      variant="rectangle"
      labels={{ switchToDark: "Alternar para modo escuro", switchToLight: "Alternar para modo claro" }}
      className={cn("ml-icon-button", className)}
      iconClassName="size-[18px]"
    />
  );
}
