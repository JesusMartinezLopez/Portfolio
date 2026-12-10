"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/ui/Primitives";
import { navigation, publicPath } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";

export function Header() {
  const home = usePathname() === "/";
  const { active, scrolled } = useActiveSection(home);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const mobileNav = useRef<HTMLElement>(null);
  const href = (id: string) => `${home ? "" : publicPath("/")}#${id}`;
  const select = (id: string) => {
    if (!open) return;
    setOpen(false);
    if (home) document.getElementById(id)?.focus({ preventScroll: true });
  };
  const links = navigation.map(({ id, label }) => (
    <a key={id} href={href(id)} aria-current={home && active === id ? "location" : undefined} onClick={() => select(id)}>{label}</a>
  ));

  useEffect(() => {
    if (!open) return;
    mobileNav.current?.querySelector("a")?.focus({ preventScroll: true });
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const desktop = matchMedia("(min-width: 760px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled || open ? " scrolled" : ""}`}>
      <div className="wrap header-inner">
        <Brand href={home ? "#inicio" : "/#inicio"} />
        <nav className="desktop-nav" aria-label="Navegación principal">{links}</nav>
        <a className="button header-cta" href={href("contacto")} aria-current={home && active === "contacto" ? "location" : undefined}>Hablemos <ArrowUpRight size={17} aria-hidden="true" /></a>
        <button ref={trigger} className="icon-button menu-button" type="button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-controls="mobile-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>
      <div className={`mobile-panel${open ? " is-open" : ""}`} inert={!open}>
        <nav ref={mobileNav} id="mobile-nav" aria-label="Navegación móvil" className="wrap">
          {links}
          <a href={href("contacto")} onClick={() => select("contacto")}>Hablemos <ArrowUpRight size={16} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}
