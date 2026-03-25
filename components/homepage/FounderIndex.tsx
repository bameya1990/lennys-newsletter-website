"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Founder } from "@/types/founder";

interface Props {
  founders: Founder[];
}

function FounderEntry({
  founder,
  index,
}: {
  founder: Founder;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: 0.05 * index }}
    >
      <Link
        href={`/founders/${founder.slug}`}
        className="group block relative"
        style={{ borderTop: "1px solid var(--color-border)" }}
      >
        {/* Hover background */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 50% 80% at 20% 50%, ${founder.accent}08 0%, transparent 70%)`,
          }}
        />

        <div className="relative flex items-center min-h-[22vh] md:min-h-[28vh] py-8 md:py-12 px-6 md:px-12 lg:px-20 gap-6 md:gap-12">
          {/* Index number */}
          <span
            className="hidden md:block absolute left-12 lg:left-20 text-[10px] tracking-[0.3em] uppercase transition-colors duration-300"
            style={{
              fontFamily: "var(--font-ui)",
              color: "var(--color-text-muted)",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Oversized decorative number — absolutely positioned */}
          <span
            className="absolute right-0 bottom-0 leading-none pointer-events-none select-none transition-opacity duration-500 opacity-[0.04] group-hover:opacity-[0.07] overflow-hidden"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(8rem, 18vw, 22rem)",
              fontWeight: 700,
              color: founder.accent,
              lineHeight: 0.85,
            }}
            aria-hidden
          >
            {index + 1}
          </span>

          {/* Content */}
          <div className="flex-1 md:pl-24 lg:pl-28">
            {/* Company label */}
            <p
              className="mb-3 tracking-[0.2em] uppercase transition-colors duration-300"
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "0.7rem",
                color: founder.accent,
              }}
            >
              {founder.company}
            </p>

            {/* Founder name */}
            <h2
              className="transition-none"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.2rem, 5.5vw, 6rem)",
                fontWeight: 400,
                lineHeight: 1.25,
                paddingBottom: "0.05em",
                color: "var(--color-text-primary)",
                letterSpacing: "-0.02em",
              }}
            >
              {founder.name}
            </h2>

            {/* Tagline */}
            <p
              className="mt-4 max-w-sm leading-relaxed"
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "0.875rem",
                color: "rgba(240, 237, 232, 0.65)",
              }}
            >
              {founder.tagline}
            </p>

            {/* Stats */}
            <div className="mt-6 flex flex-wrap gap-4">
              {founder.stats.slice(0, 3).map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <span
                    className="text-xs tracking-[0.15em] uppercase"
                    style={{
                      fontFamily: "var(--font-ui)",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {stat.label}
                  </span>
                  <span
                    className="text-base font-semibold tabular-nums"
                    style={{
                      fontFamily: "var(--font-ui)",
                      color: founder.accent,
                    }}
                  >
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <div
            className="hidden md:flex items-center justify-center w-10 h-10 shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0"
            style={{
              border: `1px solid ${founder.accent}40`,
              color: founder.accent,
            }}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Hover underline */}
        <div
          className="absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-700 ease-out"
          style={{ background: `${founder.accent}60` }}
        />
      </Link>
    </motion.div>
  );
}

export default function FounderIndex({ founders }: Props) {
  return (
    <section className="pb-24">
      {founders.map((founder, i) => (
        <FounderEntry key={founder.slug} founder={founder} index={i} />
      ))}
      <div style={{ borderTop: "1px solid var(--color-border)" }} />
    </section>
  );
}
