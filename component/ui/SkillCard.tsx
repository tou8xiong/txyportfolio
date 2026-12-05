"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/variants";

interface Props {
  title: string;
  items: readonly string[];
  className?: string;
}

export default function SkillCard({ title, items, className = "" }: Props) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`rounded-2xl p-6 md:p-7 border border-black/10 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] hover:border-accent/50 transition-colors ${className}`}
    >
      <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-accent mb-5">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="px-3 py-1.5 text-sm rounded-lg bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 text-gray-800 dark:text-gray-200"
          >
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
