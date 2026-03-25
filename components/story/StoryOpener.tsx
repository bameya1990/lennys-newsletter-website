"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { Founder } from "@/types/founder";
import Link from "next/link";

interface Props {
  founder: Founder;
}

export default function StoryOpener({ founder }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex flex-col justify-between min-h-[100dvh] px-6 md:px-12 lg:px-20"
      style={{ overflowX: "hidden" }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 20% 60%, ${founder.accent}10 0%, transparent 65%)`,
        }}
      />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between pt-8 pb-4">
        <Link
          href="/"
          className="flex items-center gap-2 transition-opacity hover:opacity-60 duration-200"
          style={{ color: "var(--color-text-muted)" }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span
            className="text-[10px] tracking-[0.25em] uppercase"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            All founders
          </span>
        </Link>

        <span
          className="tracking-[0.2em] uppercase"
          style={{ fontFamily: "var(--font-ui)", fontSize: "0.7rem", color: founder.accent }}
        >
          {founder.company}
        </span>
      </div>

      {/* Main content — parallax container */}
      <motion.div
        style={{ y: nameY, opacity: nameOpacity }}
        className="relative z-10 flex-1 flex flex-col justify-center py-12"
      >
        {/* Role label */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 tracking-[0.2em] uppercase"
          style={{ fontFamily: "var(--font-ui)", fontSize: "0.7rem", color: founder.accent }}
        >
          {founder.role}
        </motion.p>

        {/* Founder name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3rem, 9vw, 10rem)",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            fontWeight: 400,
            color: "var(--color-text-primary)",
            paddingBottom: "0.05em",
          }}
        >
          {founder.name}
        </motion.h1>

        {/* Headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl leading-relaxed italic"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.25rem",
            color: "rgba(240, 237, 232, 0.65)",
          }}
        >
          {founder.headline}
        </motion.p>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="relative z-10 flex flex-wrap gap-8 pb-12"
        style={{ borderTop: "1px solid var(--color-border)", paddingTop: "1.5rem" }}
      >
        {founder.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-1">
            <span
              className="tracking-[0.15em] uppercase"
              style={{ fontFamily: "var(--font-ui)", fontSize: "0.65rem", color: "var(--color-text-muted)" }}
            >
              {stat.label}
            </span>
            <span
              className="text-2xl font-bold tabular-nums leading-none"
              style={{ fontFamily: "var(--font-ui)", color: founder.accent }}
            >
              {stat.value}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
