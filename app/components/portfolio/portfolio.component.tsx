import Image from "next/image";
import { Heading } from "../common/heading.component";
import { Icon } from "../common/icon.component";
import { Reveal } from "../common/reveal.component";

const projects = [
  {
    image: "/images/project-01.jpg",
    name: "SaborCasero",
    description: "Landing page for a food delivery service.",
  },
  {
    image: "/images/project-02.jpg",
    name: "Dermovital",
    description: "Landing page for a beauty center.",
  },
  {
    image: "/images/project-03.jpg",
    name: "ConstruyeHoy",
    description: "Landing page for a home renovation company.",
  },
];

export const Portfolio = () => {
  return (
    <section
      id="portafolio"
      className="container-site scroll-mt-20 py-7 md:py-10"
    >
      <Reveal>
        <Heading eyebrow="Portfolio" title="Selected projects" />
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
        {projects.map((project, index) => (
          <Reveal key={project.name} className="h-full" delay={index * 100}>
            <article className="h-full overflow-hidden rounded-card border border-border bg-white shadow-card">
              <div className="relative h-50 overflow-hidden">
                <Image
                  src={project.image}
                  alt={`Example image for the ${project.name} project`}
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
                  aria-label={`View image of the ${project.name} project`}
                  className="mt-1 shrink-0 text-primary bg-primary-light rounded-md p-1 transition-colors hover:bg-primary-hover hover:text-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Icon name="external" className="h-4 w-4" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

