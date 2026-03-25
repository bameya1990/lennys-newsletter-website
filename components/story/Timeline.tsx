"use client";

import { motion } from "motion/react";
import type { TimelineEvent } from "@/types/founder";

interface Props {
  events: TimelineEvent[];
  accent: string;
}

export default function Timeline({ events, accent }: Props) {
  return (
    <section
      className="px-6 md:px-12 lg:px-20 py-24"
      style={{ borderTop: "1px solid var(--color-border)" }}
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16 tracking-[0.3em] uppercase text-[10px]"
        style={{ fontFamily: "var(--font-ui)", color: "var(--color-text-muted)" }}
      >
        The Journey
      </motion.p>

      {/* Desktop: horizontal */}
      <div className="hidden md:block relative">
        {/* Connecting line */}
        <div
          className="absolute top-2 left-0 right-0 h-px"
          style={{ background: "var(--color-border)" }}
        />

        <div
          className="grid gap-0"
          style={{ gridTemplateColumns: `repeat(${events.length}, 1fr)` }}
        >
          {events.map((event, i) => (
            <motion.div
              key={event.year}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative pr-6 pt-6"
            >
              {/* Dot */}
              <div
                className="absolute top-0 left-0 w-[5px] h-[5px] rounded-full -translate-y-[2px]"
                style={{ background: accent }}
              />

              <p
                className="mb-2 text-xs tabular-nums font-bold"
                style={{ fontFamily: "var(--font-ui)", color: accent }}
              >
                {event.year}
              </p>
              <p
                className="mb-1.5 text-sm font-medium leading-snug"
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  color: "var(--color-text-primary)",
                  fontSize: "1.05rem",
                }}
              >
                {event.title}
              </p>
              <p
                className="text-xs leading-relaxed"
                style={{ fontFamily: "var(--font-ui)", color: "var(--color-text-muted)" }}
              >
                {event.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile: vertical */}
      <div className="md:hidden flex flex-col gap-10">
        {events.map((event, i) => (
          <motion.div
            key={event.year}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="relative pl-6"
            style={{ borderLeft: `1px solid var(--color-border)` }}
          >
            {/* Dot */}
            <div
              className="absolute left-0 top-1 w-[5px] h-[5px] rounded-full -translate-x-[3px]"
              style={{ background: accent }}
            />

            <p
              className="mb-1 text-xs tabular-nums font-bold"
              style={{ fontFamily: "var(--font-ui)", color: accent }}
            >
              {event.year}
            </p>
            <p
              className="mb-1 text-base font-medium leading-snug italic"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-text-primary)" }}
            >
              {event.title}
            </p>
            <p
              className="text-xs leading-relaxed"
              style={{ fontFamily: "var(--font-ui)", color: "var(--color-text-muted)" }}
            >
              {event.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
