import { Heading } from "../common/heading.component";
import { Icon } from "../common/icon.component";
import { Reveal } from "../common/reveal.component";

const services = [
  {
    icon: "monitor" as const,
    title: "Design",
    description: "Modern, clear pages tailored to your brand.",
  },
  {
    icon: "code" as const,
    title: "Development",
    description:
      "Fast, secure landing pages built for every device.",
  },
  {
    icon: "chart" as const,
    title: "Optimization",
    description:
      "Structure and content designed to turn more visitors into customers.",
  },
];

export const Services = () => {
  return (
    <section id="servicios" className="container-site scroll-mt-20 py-8 md:py-10">
      <Reveal>
        <Heading
          eyebrow="Services"
          title="What we do"
          subtitle="Complete, simple, effective landing pages for your business."
        />
      </Reveal>
      <div className="mt-6 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-5">
        {services.map((service, index) => (
          <Reveal key={service.title} className="h-full" delay={index * 100}>
            <article className="service-card h-full min-h-37">
              <span className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
                <Icon name={service.icon} className="h-7 w-7" />
              </span>
              <h3 className="text-lg font-bold">{service.title}</h3>
              <p className="mt-1 text-sm leading-[1.4]">
                {service.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

