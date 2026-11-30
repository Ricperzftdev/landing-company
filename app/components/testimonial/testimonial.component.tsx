import { Heading } from "../common/heading.component";

export const Testimonial = () => {
  return (
    <section className="container-site py-6 md:py-10">
      <Heading eyebrow="Testimonio" title="Lo que dicen nuestros clientes" />
      <figure className="mx-auto mt-10 flex max-w-143.75 flex-col items-center gap-4 rounded-card border border-border bg-surface px-7 py-4 sm:flex-row sm:gap-8">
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

