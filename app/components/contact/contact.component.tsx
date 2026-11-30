import { Button } from "../common/button.component";
import { Reveal } from "../common/reveal.component";

export const Contact = () => {
  return (
    <section id="contacto" className="container-site scroll-mt-20 py-5">
      <Reveal className="flex flex-col items-start justify-between gap-5 rounded-panel bg-primary-light px-6 py-5 md:flex-row md:items-center md:px-11">
        <div>
          <h2 className="text-xl font-extrabold md:text-[21px]">
            Want a landing page for your business?
          </h2>
          <p className="mt-1 text-sm">
            Tell us about your project, and we'll send you a proposal with no
            obligation.
          </p>
        </div>
        <Button
          href="mailto:contacto@impulsaweb.com?subject=Request%20for%20a%20proposal"
          arrow
        >
          Request a proposal
        </Button>
      </Reveal>
    </section>
  );
}

