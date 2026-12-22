import Link from "next/link";
import type { MouseEvent } from "react";
import { cn } from "@/lib/utils";

/** Lighthouse lens mark from the MedLumen identity (same geometry as the Lumio preview). */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 101 101" className={className}>
      <g transform="translate(0 3) scale(.45)">
        <path
          fill="var(--ml-lume)"
          fillRule="evenodd"
          d="M1 120 A111 111 0 1 1 223 120 Z M12 138 H212 Q218 138 215 144 Q206 162 193 162 H31 Q18 162 9 144 Q6 138 12 138 Z M51 180 H173 Q180 180 176 188 Q170 204 153 204 H71 Q54 204 48 188 Q44 180 51 180 Z"
        />
      </g>
    </svg>
  );
}

/** Wordmark: Newsreader + 4 px lume dot. Colour follows `currentColor`. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("ml-wordmark", className)}>
      MedLumen<span aria-hidden="true" className="ml-wordmark-dot" />
    </span>
  );
}

export function BrandLink({
  href,
  className,
  label = "MedLumen, início",
  onClick,
}: {
  href: string;
  className?: string;
  label?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <Link href={href} aria-label={label} onClick={onClick} className={cn("ml-brand-link", className)}>
      <BrandMark className="size-7 shrink-0" />
      <Wordmark />
    </Link>
  );
}
