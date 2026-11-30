import { Logo } from "../common/logo.component";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Portafolio", href: "#portafolio" },
  { label: "Contacto", href: "#contacto" },
];

export const Footer = () => {
    return (
    <footer className="container-site flex flex-col items-center justify-between gap-5 py-5 md:flex-row">
      <Logo />
      <nav
        aria-label="Navegación del pie de página"
        className="flex flex-wrap justify-center gap-x-7 gap-y-3"
      >
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-xs hover:text-primary"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}