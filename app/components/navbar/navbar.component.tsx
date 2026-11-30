"use client";

import { useEffect, useState } from "react";
import { Logo } from "../common/logo.component";
import { Button } from "../common/button.component";

const links = [
  { label: "Inicio", id: "inicio" },
  { label: "Servicios", id: "servicios" },
  { label: "Portafolio", id: "portafolio" },
  { label: "Contacto", id: "contacto" },
];

export const NavBar = () => {
  const [activeId, setActiveId] = useState("inicio");

  useEffect(() => {
    let frame = 0;

    const updateActiveLink = () => {
      const marker = window.scrollY + 64 + Math.min(window.innerHeight * 0.3, 200);
      let currentId = links[0].id;

      for (const link of links) {
        const section = document.getElementById(link.id);
        if (section && section.offsetTop <= marker) currentId = link.id;
      }

      const contact = document.getElementById("contacto");
      if (
        window.scrollY > 0 &&
        contact &&
        contact.getBoundingClientRect().top <= window.innerHeight * 0.75
      ) {
        currentId = "contacto";
      }

      setActiveId(currentId);
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateActiveLink();
      });
    };

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const href = anchor?.getAttribute("href");
      if (!anchor || !href || href === "#") return;

      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;

      event.preventDefault();
      anchor.closest("details")?.removeAttribute("open");
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search,
      );
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
      scheduleUpdate();
    };

    updateActiveLink();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    document.addEventListener("click", handleAnchorClick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#edf1f7] bg-white">
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={activeId === link.id ? "location" : undefined}
              className={`border-b-2 py-5 text-[13px] transition-colors hover:text-primary ${activeId === link.id ? "border-primary font-semibold text-primary" : "border-transparent text-body"}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button href="#contacto">Solicitar propuesta</Button>
        </div>
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-lg border border-border px-3 py-2 text-sm font-semibold text-heading">
            Menú
          </summary>
          <nav
            aria-label="Navegación móvil"
            className="absolute right-0 z-30 mt-2 flex w-48 flex-col rounded-xl border border-border bg-white p-2 shadow-card-hover"
          >
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={activeId === link.id ? "location" : undefined}
                className={`rounded-md px-3 py-2 text-sm hover:bg-primary-light hover:text-primary ${activeId === link.id ? "bg-primary-light font-semibold text-primary" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
};
