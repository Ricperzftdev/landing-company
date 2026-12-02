import { Icon } from "../common/icon.component";
import { Reveal } from "../common/reveal.component";
import { ContactForm } from "./contact-form.component";

const benefits = [
  {
    icon: "users" as const,
    title: "Personalized support",
    description: "Talk directly with our team.",
  },
  {
    icon: "zap" as const,
    title: "Quick response",
    description: "Your time matters to us.",
  },
  {
    icon: "handshake" as const,
    title: "No obligation",
    description: "A proposal tailored to your business.",
  },
];

export const Contact = () => {
  return (
    <section
      id="contacto"
      className="mx-auto w-full max-w-340 scroll-mt-20 px-5 py-10 sm:px-6 lg:py-14"
    >
      <div className="grid gap-8 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start lg:gap-14">
        <Reveal className="pt-1 lg:pt-2">
          <p className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[.16em] text-primary sm:gap-5">
            <span aria-hidden="true" className="h-0.5 w-10 bg-primary sm:w-14" />
            Contact
          </p>
          <h2 className="mt-7 text-[1.875rem] font-extrabold leading-[1.15] tracking-[-.04em] text-heading sm:text-[2.125rem] lg:mt-8 lg:text-[2.5rem]">
            Your next project starts with a{" "}
            <span className="text-primary">conversation</span>.
          </h2>
          <p className="mt-5 max-w-152 text-base leading-normal text-body lg:mt-6 lg:text-lg">
            Have an idea in mind? Tell us about your business and let&apos;s
            create a website that makes a difference together.
          </p>
          <div className="mt-8 space-y-5 lg:mt-10 lg:space-y-7">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex items-center gap-4 lg:gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary lg:h-14 lg:w-14 lg:rounded-2xl">
                  <Icon name={benefit.icon} className="h-6 w-6 lg:h-7 lg:w-7" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-heading lg:text-lg">
                    {benefit.title}
                  </h3>
                  <p className="mt-0.5 text-sm leading-snug text-body lg:text-base">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal
          className="rounded-[22px] border border-[#dce7f8] bg-white px-5 py-6 shadow-[0_14px_36px_rgb(27_75_150/0.12)] sm:px-8 sm:py-8"
          delay={120}
        >
          <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-heading lg:text-[28px]">
            Let&apos;s talk about your project
          </h3>
          <p className="mt-2 text-base leading-normal text-body">
            Fill in your details and we&apos;ll get in touch with you about your
            project.
          </p>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
};
