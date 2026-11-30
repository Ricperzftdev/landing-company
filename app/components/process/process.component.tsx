import { Heading } from "../common/heading.component";
import { Icon } from "../common/icon.component";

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

export const Process = () => {
  return (
    <section className="container-site py-7 md:py-10">
      <Heading
        eyebrow="Nuestro proceso"
        title="Así trabajamos"
        subtitle="Un proceso simple, cercano y sin complicaciones."
      />
      <div className="mt-7 grid gap-5 md:mt-10 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-start md:gap-5">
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

