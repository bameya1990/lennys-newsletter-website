interface Props {
  number: number;
  title: string;
  accent: string;
}

export default function ChapterDivider({ number, title, accent }: Props) {
  return (
    <div
      className="relative overflow-visible px-6 md:px-12 lg:px-20 pt-24 pb-8"
      style={{ borderTop: "1px solid var(--color-border)" }}
    >
      {/* Oversized chapter number — bleeds off the left */}
      <span
        className="absolute left-0 top-0 leading-none pointer-events-none select-none"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--size-chapter-num)",
          fontWeight: 700,
          color: accent,
          opacity: 0.07,
          lineHeight: 0.85,
          transform: "translateX(-8%) translateY(-10%)",
        }}
        aria-hidden
      >
        {number}
      </span>

      {/* Chapter title — layered on top of the number */}
      <div className="relative z-10">
        <p
          className="mb-3 text-[10px] tracking-[0.3em] uppercase"
          style={{ fontFamily: "var(--font-ui)", color: "var(--color-text-muted)" }}
        >
          Chapter {number}
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.8rem, 4vw, 3.5rem)",
            fontWeight: 400,
            color: "var(--color-text-primary)",
            letterSpacing: "-0.01em",
            lineHeight: 1.3,
            paddingBottom: "0.1em",
          }}
        >
          {title}
        </h2>

        {/* Short accent rule */}
        <div
          className="mt-6 h-px w-24"
          style={{ background: accent, opacity: 0.45 }}
        />
      </div>
    </div>
  );
}
