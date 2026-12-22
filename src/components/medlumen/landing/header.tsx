"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Drawer } from "@/components/motion/drawer";
import { cn } from "@/lib/utils";
import { BrandMark, Wordmark } from "../shared/brand";
import { ThemeSwitch } from "../shared/theme-switch";
import { LOGIN_HREF, sectionLinks } from "./nav-links";
import { useScrollToSection } from "./scroll";

/** Fixed header: transparent over the petrol hero, glass once the hero is behind it. */
export function LandingHeader() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const go = useScrollToSection();
  const pending = useRef<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = document.getElementById("inicio");
      const limit = hero ? hero.offsetHeight - 80 : 400;
      setSolid(window.scrollY > limit);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  // After the drawer closes (scroll lock released, focus restored to the menu
  // button), move to the section that was chosen inside it.
  useEffect(() => {
    if (menuOpen || !pending.current) return;
    const id = pending.current;
    pending.current = null;
    const frame = requestAnimationFrame(() => go(id, { focus: true }));
    return () => cancelAnimationFrame(frame);
  }, [menuOpen, go]);

  const onAnchor = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    history.replaceState(null, "", `#${id}`);
    go(id, { focus: true });
  };

  return (
    <>
      <header className="ml-header" data-solid={solid || undefined}>
        <div className="ml-container flex h-full items-center justify-between gap-4">
          <a href="#inicio" onClick={onAnchor("inicio")} className="ml-brand-link" aria-label="MedLumen, início">
            <BrandMark className="size-7 shrink-0" />
            <Wordmark />
          </a>
          <nav aria-label="Principal" className="ml-header-nav">
            {sectionLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={onAnchor(link.id)} className="ml-nav-link">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <ThemeSwitch />
            <Link href={LOGIN_HREF} className="ml-pill-link">
              Entrar
            </Link>
            <button
              type="button"
              className="ml-icon-button lg:hidden"
              aria-label="Abrir menu de navegação"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </header>
      <Drawer
        open={menuOpen}
        onOpenChange={setMenuOpen}
        side="right"
        ariaLabel="Menu de navegação"
        labels={{ close: "Fechar menu" }}
        className="ml-drawer"
        backdropClassName="ml-drawer-backdrop"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <Wordmark />
          <button type="button" className="ml-icon-button" aria-label="Fechar menu" onClick={() => setMenuOpen(false)}>
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <nav aria-label="Seções" className="flex flex-col px-5 py-3">
          {sectionLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={cn("ml-drawer-link")}
              onClick={(event) => {
                event.preventDefault();
                history.replaceState(null, "", `#${link.id}`);
                pending.current = link.id;
                setMenuOpen(false);
              }}
            >
              {link.label}
            </a>
          ))}
          <Link href={LOGIN_HREF} className="ml-button ml-button-primary mt-5 w-full">
            Entrar
          </Link>
        </nav>
      </Drawer>
    </>
  );
}
