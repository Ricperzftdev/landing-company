import { Button } from "../common/button.component";

export const Contact = () => {
  return (
    <section id="contacto" className="container-site scroll-mt-20 py-5">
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

