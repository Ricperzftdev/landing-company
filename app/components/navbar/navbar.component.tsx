import { Logo } from "../common/logo.component";
import { Button } from "../common/button.component";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Portafolio", href: "#portafolio" },
  { label: "Contacto", href: "#contacto" },
];

export const NavBar = () => {
  return (
    <header className="border-b border-[#edf1f7] bg-white">
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {links.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              className={`border-b-2 py-5 text-[13px] transition-colors hover:text-primary ${i === 0 ? "border-primary font-semibold text-primary" : "border-transparent text-body"}`}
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
                key={link.label}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm hover:bg-primary-light hover:text-primary"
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
