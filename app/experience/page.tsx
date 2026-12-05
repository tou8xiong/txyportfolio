"use client";
import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import PageHeader from "@/component/ui/PageHeader";
import ImageCarousel from "@/component/ui/ImageCarousel";
import { EXPERIENCE_DATA } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/variants";

const typeBadge: Record<string, string> = {
  "Part-time": "bg-accent-violet/20 text-sky-600 dark:text-sky-300",
  Volunteer: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
};

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0d0d0d] text-black dark:text-gray-100 transition-colors duration-300">
      <PageHeader title="Experience Work" />

      <motion.div variants={fadeUp} initial="hidden" animate="visible" className="mx-auto max-w-5xl px-4 sm:px-6 pt-14 pb-10">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent flex items-center gap-3">
          <span className="h-px w-10 bg-accent/60" />
          Where I&apos;ve worked
        </p>
        <h2 className="mt-3 text-4xl sm:text-5xl font-bold">Work Experience</h2>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative mx-auto max-w-5xl space-y-8 px-4 sm:px-6 pb-24"
      >
        {EXPERIENCE_DATA.map((exp) => (
          <motion.article
            key={exp.role + exp.company}
            variants={fadeUp}
            className="rounded-2xl border border-black/10 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-5 sm:p-8 hover:border-accent/40 transition-colors"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold">{exp.role}</h3>
                <p className="mt-1 text-gray-600 dark:text-gray-400">
                  {exp.company} · {exp.place}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${typeBadge[exp.type]}`}>{exp.type}</span>
                <span className="font-mono text-xs text-gray-500">{exp.period}</span>
              </div>
            </div>

            <ImageCarousel images={exp.images} alt={`${exp.company} photo`} fit="contain" className="mt-6" />

            <ul className="mt-6 space-y-2.5">
              {exp.points.map((point) => (
                <li key={point} className="flex gap-3 text-gray-700 dark:text-gray-300">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {point}
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 px-2.5 py-1 font-mono text-xs text-gray-700 dark:text-gray-300"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <a
              href={exp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              <FiExternalLink size={15} />
              {exp.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}
