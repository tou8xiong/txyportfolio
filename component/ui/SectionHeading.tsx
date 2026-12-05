"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/variants";

interface Props {
  title: string;
  subtitle?: string;
  index?: string;
}

export default function SectionHeading({ title, subtitle, index }: Props) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="max-w-6xl mx-auto mb-12 md:mb-16"
    >
      <p className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-accent flex items-center gap-3">
        {index ? <span>{index}</span> : null}
        <span className="h-px w-10 bg-accent/60" />
        {subtitle}
      </p>
      <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">{title}</h2>
    </motion.div>
  );
}
