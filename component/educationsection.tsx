"use client";
import { motion } from "framer-motion";
import SectionHeading from "@/component/ui/SectionHeading";
import SectionDivider from "@/component/ui/SectionDivider";
import { EDUCATION_DATA, TRAINING_DATA } from "@/lib/data";
import { fadeUp, stagger } from "@/lib/variants";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-16 px-4 sm:px-8 py-20 md:py-28">
      <SectionHeading index="02" title="Education" subtitle="My learning journey" />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2"
      >
        <div className="relative space-y-6 border-l border-black/15 dark:border-white/15 pl-8">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-gray-500">Education</p>
          {EDUCATION_DATA.map((item) => (
            <motion.div key={item.degree} variants={fadeUp} className="relative">
              <span
                className={`absolute -left-[39px] top-6 h-3 w-3 rounded-full border-2 border-accent ${
                  item.current ? "bg-accent" : "bg-white dark:bg-[#0d0d0d]"
                }`}
              />
              <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-6 hover:border-accent/50 transition-colors">
                {item.current ? (
                  <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-xs text-accent">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                    Current
                  </span>
                ) : null}
                <h3 className="text-xl font-semibold">{item.degree}</h3>
                <p className="mt-1 text-gray-700 dark:text-gray-300">{item.school}</p>
                <p className="text-sm text-gray-500">{item.place}</p>
                <p className="mt-3 font-mono text-xs text-gray-500">{item.period}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative space-y-6 border-l border-black/15 dark:border-white/15 pl-8">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-gray-500">Training &amp; certificates</p>
          {TRAINING_DATA.map((item) => (
            <motion.div key={item.title} variants={fadeUp} className="relative">
              <span className="absolute -left-[39px] top-6 h-3 w-3 rounded-full border-2 border-accent-violet bg-white dark:bg-[#0d0d0d]" />
              <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-6 hover:border-accent/50 transition-colors">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-1 text-gray-700 dark:text-gray-300">{item.provider}</p>
                <p className="mt-3 font-mono text-xs text-gray-500">{item.period}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <SectionDivider />
    </section>
  );
}
