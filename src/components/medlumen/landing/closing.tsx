"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type MouseEvent } from "react";
import { BrandMark, Wordmark } from "../shared/brand";
import { HERO_POSTER_SRC } from "./hero";
import { LOGIN_HREF, sectionLinks } from "./nav-links";
import { Reveal } from "./reveal";
import { useScrollToSection } from "./scroll";

export function Closing() {
  return (
    <section id="comecar" className="ml-closing" aria-labelledby="comecar-title">
      <Image src={HERO_POSTER_SRC} alt="" fill loading="lazy" sizes="100vw" className="ml-closing-media" aria-hidden="true" />
      <div className="ml-closing-veil" aria-hidden="true" />
      <Reveal className="ml-closing-copy">
        <h2 id="comecar-title" className="ml-h2">
          O que você vai estudar hoje?
        </h2>
        <Link href={LOGIN_HREF} className="ml-button ml-button-primary ml-button-lg">
          Começar a estudar
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </Reveal>
    </section>
  );
}

export function LandingFooter() {
  const go = useScrollToSection();
  const onAnchor = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    history.replaceState(null, "", `#${id}`);
    go(id, { focus: true });
  };
  return (
    <footer className="ml-footer">
      <div className="ml-container ml-footer-grid">
        <div className="max-w-sm">
          <a href="#inicio" onClick={onAnchor("inicio")} className="ml-brand-link" aria-label="MedLumen, voltar ao início">
            <BrandMark className="size-7 shrink-0" />
            <Wordmark />
          </a>
          <p className="ml-body mt-3 text-muted-foreground">
            Estudo para residência médica: o que mais cai, onde você erra e o que revisar hoje.
          </p>
        </div>
        <nav aria-label="Rodapé" className="ml-footer-nav">
          {sectionLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={onAnchor(link.id)} className="ml-footer-link">
              {link.label}
            </a>
          ))}
          <Link href={LOGIN_HREF} className="ml-footer-link">
            Entrar
          </Link>
          <a href="#inicio" onClick={onAnchor("inicio")} className="ml-footer-link">
            Voltar ao início
          </a>
        </nav>
      </div>
      <div className="ml-container">
        <p className="ml-caption border-t border-border py-5 text-muted-foreground">
          © 2026 MedLumen · Protótipo de interface (Termos e Privacidade a definir)
        </p>
      </div>
    </footer>
  );
}
