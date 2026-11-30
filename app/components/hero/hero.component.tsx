import Image from "next/image";
import { Button } from "../common/button.component";

export const Hero = () => {
  return (
    <section
      id="inicio"
      className="container-site grid scroll-mt-20 items-center gap-5 pb-8 pt-10 md:min-h-102.5 md:grid-cols-[.95fr_1.05fr] md:gap-0 md:pb-3 md:pt-6"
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
      <div className="relative mx-auto w-full max-w-137.5">
        <Image
          src="/images/hero-laptop.png"
          alt="Laptop con ejemplo de una landing page de entrenamiento"
          width={1447}
          height={1087}
          priority
          className="relative z-10 h-auto w-full"
        />
      </div>
    </section>
  );
};
