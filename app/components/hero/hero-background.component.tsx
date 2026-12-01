export const HeroBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-screen -translate-x-1/2 overflow-hidden"
    >
      <svg
        className="hidden h-full w-full md:block"
        viewBox="0 0 977 440"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="hero-wave" x1="970" y1="35" x2="350" y2="365" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E4F0FF" stopOpacity=".88" />
            <stop offset=".62" stopColor="#EAF3FF" stopOpacity=".72" />
            <stop offset="1" stopColor="#F5F9FF" stopOpacity=".25" />
          </linearGradient>
          <linearGradient id="hero-lower-wave" x1="925" y1="325" x2="470" y2="430" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E8F2FF" stopOpacity=".7" />
            <stop offset="1" stopColor="#F5F9FF" stopOpacity=".18" />
          </linearGradient>
        </defs>
        <path
          d="M977 0H754C661 45 608 125 547 191C486 257 416 284 316 292C447 303 518 354 612 388C744 437 863 390 977 325V0Z"
          fill="url(#hero-wave)"
        />
        <path
          d="M977 320C853 403 742 428 611 386C759 451 868 463 977 406V320Z"
          fill="url(#hero-lower-wave)"
        />
      </svg>
      <div className="absolute right-[-45%] -top-20 h-[75%] w-[135%] rotate-[-25deg] rounded-[50%] bg-[#e9f3ff]/70 md:hidden" />
      <div className="absolute right-[-55%] bottom-[5%] h-[42%] w-[115%] rotate-[-16deg] rounded-[50%] bg-[#f1f7ff]/70 md:hidden" />
    </div>
  );
};
