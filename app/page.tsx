import Image from "next/image";
import {
  FiArrowRight,
  FiBarChart2,
  FiCode,
  FiExternalLink,
  FiMonitor,
} from "react-icons/fi";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Portafolio", href: "#portafolio" },
  { label: "Contacto", href: "#contacto" },
];

function Icon({
  name,
  className = "",
}: {
  name: "arrow" | "monitor" | "code" | "chart" | "external";
  className?: string;
}) {
  const icons = {
    arrow: FiArrowRight,
    monitor: FiMonitor,
    code: FiCode,
    chart: FiBarChart2,
    external: FiExternalLink,
  };
  const Component = icons[name];
  return <Component aria-hidden="true" className={className} />;
}

function Brand() {
  return (
    <a
      href="#inicio"
      aria-label="ImpulsaWeb, ir al inicio"
      className="inline-flex shrink-0 items-center gap-2 text-[21px] font-extrabold tracking-[-.055em] text-heading"
    >
      <span aria-hidden="true" className="flex h-6 items-end gap-0.75">
        <span className="h-1.75 w-1.5 rotate-25 rounded-full bg-primary" />
        <span className="h-3.75 w-1.75 rotate-15 rounded-full bg-[#3c8cff]" />
        <span className="h-5.75 w-1.75 rotate-6 rounded-full bg-primary" />
      </span>
      <span>
        Impulsa<span className="text-primary">Web</span>
      </span>
    </a>
  );
}

function Button({
  href,
  children,
  secondary = false,
  arrow = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
  arrow?: boolean;
}) {
  return (
    <a
      href={href}
      className={`${secondary ? "btn-secondary" : "btn-primary"} whitespace-nowrap`}
    >
      {children}
      {arrow && <Icon name="arrow" className="h-4 w-4" />}
    </a>
  );
}

function Header() {
  return (
    <header className="border-b border-[#edf1f7] bg-white">
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Brand />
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
}

function LaptopShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-137.5">
      <Image
        src="/images/hero-laptop.png"
        alt="Laptop con ejemplo de una landing page de entrenamiento"
        width={1447}
        height={1087}
        priority
        className="relative z-10 h-auto w-full"
      />
      <div
        className="laptop-screen absolute z-20 overflow-hidden bg-[#10191c] text-white"
        aria-hidden="true"
      >
        <Image
          src="/images/project-02.jpg"
          alt=""
          width={1920}
          height={1281}
          className="absolute right-[-10%] top-0 h-full w-[65%] object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0c1518] via-[#0c1518]/95 to-transparent" />
        <div className="relative flex h-full flex-col px-[7%] py-[7%]">
          <div className="flex items-center justify-between text-[clamp(3px,.52vw,8px)]">
            <b>◉ FitHub</b>
            <span>Inicio&nbsp;&nbsp; Servicios&nbsp;&nbsp; Contacto</span>
            <b className="rounded-full bg-[#dfff58] px-2 py-1 text-black">
              Reserva clase
            </b>
          </div>
          <div className="mb-[8%] mt-auto max-w-[55%]">
            <p className="text-[clamp(9px,1.45vw,20px)] font-extrabold leading-tight tracking-tight">
              Entrena, progresa
              <br />y logra tus metas
            </p>
            <p className="mt-[5%] text-[clamp(4px,.63vw,9px)]">
              Planes de entrenamiento personalizados en un ambiente motivador.
            </p>
            <span className="mt-[8%] inline-block rounded-full bg-[#dfff58] px-3 py-1.5 text-[clamp(4px,.62vw,9px)] font-bold text-black">
              Comienza ahora
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="container-site grid items-center gap-5 pb-8 pt-10 md:min-h-102.5 md:grid-cols-[.95fr_1.05fr] md:gap-0 md:pb-3 md:pt-6"
    >
      <div className="relative z-10 max-w-118.75">
        <span className="inline-flex rounded-full bg-primary-light px-3 py-1 text-sm font-semibold text-primary">
          Landing pages para negocios
        </span>
        <h1 className="mt-4 text-[clamp(2.35rem,4.2vw,3.55rem)] font-extrabold leading-[1.12] tracking-[-.055em] text-heading">
          Landing pages claras, rápidas y pensadas para{" "}
          <span className="text-primary">convertir</span>
        </h1>
        <p className="mt-5 max-w-112.5 text-[16px] leading-[1.45] md:text-[17px]">
          Diseñamos y desarrollamos landing pages profesionales que presentan tu
          negocio, generan confianza y te ayudan a conseguir más clientes.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button href="#portafolio" arrow>
            Ver ejemplos
          </Button>
          <Button href="#contacto" secondary>
            Solicitar propuesta
          </Button>
        </div>
      </div>
      <LaptopShowcase />
    </section>
  );
}

function Heading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center">
      <p className="section-label">{eyebrow}</p>
      <h2 className="section-title mt-1.5">{title}</h2>
      {subtitle && (
        <p className="mt-1.5 text-[15px] md:text-base">{subtitle}</p>
      )}
    </div>
  );
}

const services = [
  {
    icon: "monitor" as const,
    title: "Diseño",
    description: "Páginas modernas, claras y alineadas con tu marca.",
  },
  {
    icon: "code" as const,
    title: "Desarrollo",
    description:
      "Landing pages rápidas, seguras y adaptadas a todos los dispositivos.",
  },
  {
    icon: "chart" as const,
    title: "Optimización",
    description:
      "Estructura y contenidos pensados para convertir más visitas en clientes.",
  },
];

function Services() {
  return (
    <section id="servicios" className="container-site scroll-mt-8 py-8 md:py-4">
      <Heading
        eyebrow="Servicios"
        title="Lo que hacemos"
        subtitle="Landing pages completas, simples y efectivas para tu negocio."
      />
      <div className="mt-6 grid gap-4 md:mt-4 md:grid-cols-3 md:gap-5">
        {services.map((service) => (
          <article key={service.title} className="service-card min-h-37">
            <span className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
              <Icon name={service.icon} className="h-7 w-7" />
            </span>
            <h3 className="text-lg font-bold">{service.title}</h3>
            <p className="mt-1 text-sm leading-[1.4]">{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const steps = [
  {
    title: "Conversamos",
    description: "Nos cuentas sobre tu negocio y tus objetivos.",
  },
  {
    title: "Creamos tu landing page",
    description: "Diseñamos y desarrollamos una propuesta a tu medida.",
  },
  {
    title: "Lanzamos",
    description: "Publicamos tu página y queda lista para recibir clientes.",
  },
];

function Process() {
  return (
    <section className="container-site py-7 md:py-5">
      <Heading
        eyebrow="Nuestro proceso"
        title="Así trabajamos"
        subtitle="Un proceso simple, cercano y sin complicaciones."
      />
      <div className="mt-7 grid gap-5 md:mt-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-start md:gap-5">
        {steps.map((step, i) => (
          <div key={step.title} className="contents">
            <div className="flex gap-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-light text-lg font-bold text-primary">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[15px] font-bold">{step.title}</h3>
                <p className="mt-1 text-[13px] leading-[1.35]">
                  {step.description}
                </p>
              </div>
            </div>
            {i < 2 && (
              <Icon
                name="arrow"
                className="hidden h-5 w-5 self-center text-primary md:block"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const projects = [
  {
    image: "/images/project-01.jpg",
    name: "SaborCasero",
    description: "Landing page para un servicio de comida a domicilio.",
  },
  {
    image: "/images/project-02.jpg",
    name: "Dermovital",
    description: "Landing page para un centro de estética.",
  },
  {
    image: "/images/project-03.jpg",
    name: "ConstruyeHoy",
    description: "Landing page para una empresa de remodelaciones.",
  },
];

function Portfolio() {
  return (
    <section
      id="portafolio"
      className="container-site scroll-mt-8 py-7 md:py-5"
    >
      <Heading eyebrow="Portafolio" title="Algunos proyectos" />
      <div className="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
        {projects.map((project) => (
          <article
            key={project.name}
            className="overflow-hidden rounded-card border border-border bg-white shadow-card"
          >
            <div className="relative h-37.5 overflow-hidden md:h-30">
              <Image
                src={project.image}
                alt={`Imagen de ejemplo del proyecto ${project.name}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-start justify-between gap-3 px-5 py-3">
              <div>
                <h3 className="text-sm font-bold">{project.name}</h3>
                <p className="mt-0.5 text-[12px] leading-[1.35]">
                  {project.description}
                </p>
              </div>
              <a
                href={project.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver imagen del proyecto ${project.name}`}
                className="mt-1 shrink-0 text-primary"
              >
                <Icon name="external" className="h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="container-site py-6 md:py-4">
      <Heading eyebrow="Testimonio" title="Lo que dicen nuestros clientes" />
      <figure className="mx-auto mt-5 flex max-w-143.75 flex-col items-center gap-4 rounded-card border border-border bg-surface px-7 py-4 sm:flex-row sm:gap-8">
        <div
          className="flex h-22 w-22 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#dbe6f5] to-[#a5b9d7] text-2xl font-bold text-heading"
          aria-hidden="true"
        >
          CM
        </div>
        <figcaption className="text-center sm:text-left">
          <blockquote className="text-[14px] italic leading-[1.35] text-heading">
            “Muy buen trabajo. Entendieron rápido lo que necesitaba, la página
            quedó muy profesional y ya estamos recibiendo más consultas.”
          </blockquote>
          <p className="mt-2 text-[13px] font-bold text-heading">
            Carlos Méndez
          </p>
          <p className="text-[12px]">Propietario de SaborCasero</p>
        </figcaption>
      </figure>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="container-site scroll-mt-8 py-5">
      <div className="flex flex-col items-start justify-between gap-5 rounded-panel bg-primary-light px-6 py-5 md:flex-row md:items-center md:px-11">
        <div>
          <h2 className="text-xl font-extrabold md:text-[21px]">
            ¿Te gustaría una landing page para tu negocio?
          </h2>
          <p className="mt-1 text-sm">
            Conversemos sobre tu proyecto y te enviamos una propuesta sin
            compromiso.
          </p>
        </div>
        <Button
          href="mailto:contacto@impulsaweb.com?subject=Solicitud%20de%20propuesta"
          arrow
        >
          Solicitar propuesta
        </Button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="container-site flex flex-col items-center justify-between gap-5 py-5 md:flex-row">
      <Brand />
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

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <Portfolio />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
