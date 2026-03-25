"use client";

import { motion } from "motion/react";

interface Props {
  body: string;
}

export default function ChapterBody({ body }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="px-6 md:px-12 lg:px-20 py-10"
    >
      <p
        className="leading-[1.85] text-base md:text-lg"
        style={{
          fontFamily: "var(--font-ui)",
          color: "var(--color-text-secondary)",
          maxWidth: "var(--space-readable)",
          margin: "0 auto 0 0",
        }}
      >
        {body}
      </p>
    </motion.div>
  );
}
