"use client";

import { motion } from "motion/react";

const words = ["Five founders.", "Five impossible", "journeys."];

export default function HomepageHero() {
  return (
    <section className="relative flex flex-col justify-center min-h-[90vh] px-6 md:px-12 lg:px-20 pt-24 pb-16" style={{ overflowX: "hidden" }}>
      {/* Radial glow behind text */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 30% 50%, rgba(255,255,255,0.025) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-10 tracking-[0.25em] uppercase text-[11px]"
          style={{
            fontFamily: "var(--font-ui)",
            color: "var(--color-text-muted)",
          }}
        >
          Lenny&apos;s Podcast — Founder Origins
        </motion.p>

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--size-display)",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            fontWeight: 400,
            color: "var(--color-text-primary)",
          }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3 + i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10 max-w-md text-base leading-relaxed"
          style={{
            fontFamily: "var(--font-ui)",
            color: "var(--color-text-secondary)",
          }}
        >
          Origin stories drawn from Lenny Rachitsky&apos;s interviews — the
          moments of rejection, conviction, and transformation that shaped these
          companies.
        </motion.p>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "var(--color-text-muted)" }}
      >
        <span
          className="tracking-[0.2em] uppercase text-[10px]"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          Scroll
        </span>
        <div
          className="w-px h-12 overflow-hidden"
          style={{ background: "var(--color-border)" }}
        >
          <motion.div
            className="w-full h-1/2"
            style={{ background: "var(--color-text-muted)" }}
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
