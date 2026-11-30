import Image from "next/image";
import { NavBar } from "./components/navbar/navbar.component";
import { Footer } from "./components/footer/footer.component";
import { Button } from "./components/common/button.component";
import { Icon } from "./components/common/icon.component";
import { Hero } from "./components/hero/hero.component";
import {Heading} from "./components/common/heading.component";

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

export default function Home() {
  return (
    <>
      <NavBar />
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
