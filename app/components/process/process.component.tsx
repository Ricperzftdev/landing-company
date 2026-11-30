import { Heading } from "../common/heading.component";
import { Icon } from "../common/icon.component";
import { Reveal } from "../common/reveal.component";

const steps = [
  {
    title: "Let's talk",
    description: "Tell us about your business and your goals.",
  },
  {
    title: "We build your landing page",
    description: "We design and develop a solution tailored to you.",
  },
  {
    title: "We launch",
    description: "We publish your page, ready to welcome new customers.",
  },
];

export const Process = () => {
  return (
    <section className="container-site py-7 md:py-10">
      <Reveal>
        <Heading
          eyebrow="Our process"
          title="How we work"
          subtitle="A simple, personal process without the hassle."
        />
      </Reveal>
      <Reveal className="mt-7 grid gap-5 md:mt-10 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-start md:gap-5">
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
      </Reveal>
    </section>
  );
}

