import Image from "next/image";
import { Button } from "../common/button.component";
import { Reveal } from "../common/reveal.component";
import { HeroBackground } from "./hero-background.component";

export const Hero = () => {
  return (
    <section
      id="inicio"
      className="container-site relative isolate grid scroll-mt-20 items-center gap-5 pb-8 pt-10 md:min-h-102.5 md:grid-cols-[.95fr_1.05fr] md:gap-0 md:pb-3 md:pt-6"
    >
      <HeroBackground />
      <Reveal className="relative z-10 max-w-118.75">
        <span className="inline-flex rounded-full bg-primary-light px-3 py-1 text-sm font-semibold text-primary">
          Landing pages for businesses
        </span>
        <h1 className="mt-4 text-[clamp(2.35rem,4.2vw,3.55rem)] font-extrabold leading-[1.12] tracking-[-.055em] text-heading">
          Clear, fast landing pages designed to{" "}
          <span className="text-primary">convert</span>
        </h1>
        <p className="mt-5 max-w-112.5 text-[16px] leading-[1.45] md:text-[17px]">
          We design and build professional landing pages that showcase your
          business, build trust, and help you win more customers.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Button href="#portafolio" arrow>
            View examples
          </Button>
          <Button href="#contacto" secondary>
            Request a proposal
          </Button>
        </div>
      </Reveal>
      <Reveal className="relative z-10 mx-auto w-full max-w-137.5" delay={120}>
        <Image
          src="/images/hero-laptop-img.png"
          alt="Laptop displaying an example fitness landing page"
          width={1447}
          height={1087}
          priority
          className="relative z-10 h-auto w-full"
        />
      </Reveal>
    </section>
  );
};
