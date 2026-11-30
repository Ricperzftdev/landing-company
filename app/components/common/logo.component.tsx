export const Logo = () => {
  return (
    <a
      href="#inicio"
      aria-label="ImpulsaWeb, ir al inicio"
      className="inline-flex shrink-0 items-center gap-2 text-[21px] font-extrabold tracking-[-.055em] text-heading"
    >
      <span aria-hidden="true" className="flex h-6 items-end gap-0.75">
        <span className="h-1.75 w-1.5 rotate-25 rounded-full bg-primary" />
        <span className="h-3.75 w-1.75 rotate-15 rounded-full bg-[#3c8cff]" />
        <span className="h-5.75 w-1.75 rotate-6 rounded-full bg-primary" />
      </span>
      <span>
        Impulsa<span className="text-primary">Web</span>
      </span>
    </a>
  );
};
