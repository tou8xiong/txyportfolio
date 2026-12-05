"use client";
import { motion } from "framer-motion";
import SectionHeading from "@/component/ui/SectionHeading";
import SkillCard from "@/component/ui/SkillCard";
import { PROFILE, SKILLS_DATA } from "@/lib/data";
import { stagger } from "@/lib/variants";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 px-4 sm:px-8 py-20 md:py-28 pb-24 md:pb-32">
      <SectionHeading index="03" title="Skills" subtitle="Tools & technologies" />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {SKILLS_DATA.map((skill, index) => (
          <SkillCard
            key={skill.title}
            title={skill.title}
            items={skill.items}
            className={index === 3 ? "lg:col-span-2" : ""}
          />
        ))}
      </motion.div>

      <footer className="mx-auto mt-20 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-black/10 dark:border-white/10 pt-8 text-sm text-gray-500 md:flex-row">
        <p>© 2026 {PROFILE.name}</p>
        <a href={`mailto:${PROFILE.email}`} className="hover:text-accent transition-colors">
          {PROFILE.email}
        </a>
      </footer>
    </section>
  );
}
