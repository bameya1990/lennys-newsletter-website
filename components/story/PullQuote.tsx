"use client";

import { motion } from "motion/react";

interface Props {
  quote: string;
  attribution?: string;
  accent: string;
}

export default function PullQuote({ quote, attribution, accent }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full overflow-hidden py-20 md:py-28 my-8"
      style={{ background: "rgba(255,255,255,0.015)" }}
    >
      {/* Giant decorative opening quote */}
      <span
        className="absolute left-6 md:left-12 lg:left-20 top-4 leading-none pointer-events-none select-none"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(8rem, 18vw, 20rem)",
          fontWeight: 700,
          color: accent,
          opacity: 0.15,
          lineHeight: 0.8,
        }}
        aria-hidden
      >
        &ldquo;
      </span>

      {/* Quote content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-20 flex justify-center">
        <div className="w-full max-w-3xl">
          {/* Left accent border */}
          <div
            className="mb-8 h-px w-16"
            style={{ background: accent, opacity: 0.5 }}
          />

          <blockquote
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.5rem, 3.5vw, 2.6rem)",
              fontStyle: "italic",
              fontWeight: 400,
              color: "var(--color-text-primary)",
              lineHeight: 1.45,
              letterSpacing: "-0.01em",
              paddingBottom: "0.1em",
            }}
          >
            &ldquo;{quote}&rdquo;
          </blockquote>

          {attribution && (
            <p
              className="mt-8 tracking-[0.2em] uppercase text-[10px]"
              style={{
                fontFamily: "var(--font-ui)",
                color: "var(--color-text-muted)",
              }}
            >
              — {attribution}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
