const SectionDivider = ({ inverted = false }: { inverted?: boolean }) => (
  <div className={`relative h-16 overflow-hidden ${inverted ? "rotate-180" : ""}`} aria-hidden="true">
    <svg
      className="absolute bottom-0 w-full h-full"
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d="M0 64L48 58.7C96 53 192 43 288 37.3C384 32 480 32 576 37.3C672 43 768 53 864 53.3C960 53 1056 43 1152 37.3C1248 32 1344 32 1392 32H1440V0H0V64Z"
        className="fill-background"
      />
    </svg>
  </div>
);

export default SectionDivider;
