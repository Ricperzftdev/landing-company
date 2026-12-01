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
      className="mx-auto w-full max-w-[85rem] scroll-mt-20 px-5 py-10 sm:px-6 sm:py-14 lg:py-20"
    >
      <div className="grid gap-8 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start lg:gap-14">
        <Reveal className="pt-1 lg:pt-2">
          <p className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[.16em] text-primary sm:gap-5 md:text-base">
            <span aria-hidden="true" className="h-0.5 w-10 bg-primary sm:w-14" />
            Contact
          </p>
          <h2 className="mt-7 text-[2.15rem] font-extrabold leading-[1.1] tracking-[-.055em] text-heading sm:mt-10 sm:text-[clamp(2.7rem,4.15vw,4rem)] sm:leading-[1.07] lg:mt-11">
            Your next project starts with a{" "}
            <span className="text-primary">conversation</span>.
          </h2>
          <p className="mt-5 max-w-[38rem] text-base leading-[1.5] text-heading sm:mt-8 sm:text-lg sm:leading-[1.45] lg:text-[22px]">
            Have an idea in mind? Tell us about your business and let&apos;s
            create a website that makes a difference together.
          </p>
          <div className="mt-8 space-y-5 sm:mt-12 sm:space-y-8 lg:mt-14 lg:space-y-10">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex items-center gap-4 sm:gap-6 lg:gap-8">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary sm:h-20 sm:w-20 sm:rounded-3xl lg:h-24 lg:w-24">
                  <Icon name={benefit.icon} className="h-7 w-7 sm:h-10 sm:w-10 lg:h-12 lg:w-12" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-heading sm:text-xl lg:text-2xl">
                    {benefit.title}
                  </h3>
                  <p className="mt-0.5 text-sm leading-snug text-heading sm:mt-1 sm:text-base lg:text-lg">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal
          className="rounded-[22px] border border-[#dce7f8] bg-white px-5 py-6 shadow-[0_14px_36px_rgb(27_75_150_/_0.12)] sm:rounded-[28px] sm:px-9 sm:py-8 md:p-10"
          delay={120}
        >
          <h3 className="text-[1.55rem] font-extrabold leading-tight tracking-[-.04em] text-heading sm:text-[clamp(1.85rem,2.9vw,2.75rem)]">
            Let&apos;s talk about your project
          </h3>
          <p className="mt-2 text-base leading-snug text-heading sm:mt-3 sm:text-lg md:text-xl">
            Fill in your details and we&apos;ll get in touch with you about your
            project.
          </p>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
};
