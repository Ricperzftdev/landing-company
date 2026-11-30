import { Heading } from "../common/heading.component";
import { Icon } from "../common/icon.component";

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

export const Services = () => {
  return (
    <section id="servicios" className="container-site scroll-mt-20 py-8 md:py-10">
      <Heading
        eyebrow="Servicios"
        title="Lo que hacemos"
        subtitle="Landing pages completas, simples y efectivas para tu negocio."
      />
      <div className="mt-6 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-5">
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

