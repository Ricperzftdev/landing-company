"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "../common/logo.component";
import { Button } from "../common/button.component";
import { Icon } from "../common/icon.component";

const links = [
  { label: "Home", id: "inicio" },
  { label: "Services", id: "servicios" },
  { label: "Portfolio", id: "portafolio" },
  { label: "Contact", id: "contacto" },
];

export const NavBar = () => {
  const [activeId, setActiveId] = useState("inicio");
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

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

    const closeMenuOnOutsideClick = (event: PointerEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        mobileMenuRef.current.open = false;
      }
    };

    const closeMenuOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileMenuRef.current?.open) {
        mobileMenuRef.current.open = false;
        mobileMenuRef.current.querySelector("summary")?.focus();
      }
    };

    updateActiveLink();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    document.addEventListener("click", handleAnchorClick);
    document.addEventListener("pointerdown", closeMenuOnOutsideClick);
    document.addEventListener("keydown", closeMenuOnEscape);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      document.removeEventListener("click", handleAnchorClick);
      document.removeEventListener("pointerdown", closeMenuOnOutsideClick);
      document.removeEventListener("keydown", closeMenuOnEscape);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#edf1f7] bg-white">
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav
          aria-label="Main navigation"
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
          <Button href="#contacto">Request a proposal</Button>
        </div>
        <details ref={mobileMenuRef} className="relative md:hidden">
          <summary
            aria-label="Open navigation menu"
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-heading transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden"
          >
            <Icon name="menu" className="h-6 w-6" />
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-full z-50 mt-3 flex w-56 flex-col rounded-xl border border-border bg-white p-2 shadow-card-hover"
          >
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={activeId === link.id ? "location" : undefined}
                className={`rounded-md px-3 py-2.5 text-sm hover:bg-primary-light hover:text-primary ${activeId === link.id ? "bg-primary-light font-semibold text-primary" : ""}`}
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
