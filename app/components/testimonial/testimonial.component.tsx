import { Heading } from "../common/heading.component";
import { Reveal } from "../common/reveal.component";
import {
  TestimonialCarousel,
  type TestimonialItem,
} from "./testimonial-carousel.component";

const testimonials: TestimonialItem[] = [
  {
    quote:
      "Excellent work. They quickly understood what I needed, the page looks very professional, and we're already receiving more inquiries.",
    name: "Carlos Méndez",
    role: "Owner of SaborCasero",
    initials: "CM",
  },
  {
    quote:
      "The new page explains our services clearly and makes it easy for visitors to reach us.",
    name: "Example review 1",
    role: "Illustrative copy — replace with a verified client quote",
    initials: "01",
    sample: true,
  },
  {
    quote:
      "The process was straightforward, and the finished page works beautifully on every screen.",
    name: "Example review 2",
    role: "Illustrative copy — replace with a verified client quote",
    initials: "02",
    sample: true,
  },
  {
    quote:
      "The process was straightforward, and the finished page works beautifully on every screen.",
    name: "Example review 3",
    role: "Illustrative copy — replace with a verified client quote",
    initials: "03",
    sample: true,
  },
];

export const Testimonial = () => {
  return (
    <section className="container-site py-6 md:py-10">
      <Reveal>
        <Heading eyebrow="Testimonials" title="What our clients say" />
      </Reveal>
      <Reveal className="mx-auto mt-10 max-w-143.75">
        <TestimonialCarousel testimonials={testimonials} />
        <p className="mt-3 text-center text-xs text-muted">
          Sample reviews are illustrative and should be replaced with verified
          client feedback.
        </p>
      </Reveal>
    </section>
  );
};
