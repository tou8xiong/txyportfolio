"use client";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "@/component/ui/SectionHeading";
import SectionDivider from "@/component/ui/SectionDivider";
import ImageCarousel from "@/component/ui/ImageCarousel";
import { CLIENT_PROJECTS, PERSONAL_PROJECTS, type Project } from "@/lib/data";
import { fadeUp } from "@/lib/variants";

const hostOf = (href: string) => new URL(href).host.replace(/^www\./, "");
const linkLabel = (href: string) => (hostOf(href) === "github.com" ? "View on GitHub" : `Visit ${hostOf(href)}`);

function FeaturedProject({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
      <ImageCarousel
        images={project.images}
        alt={`${project.name} screenshot`}
        autoPlayMs={4500}
        className={`shadow-2xl shadow-black/20 ${flip ? "lg:order-2" : ""}`}
      />
      <div className="space-y-5">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent">{project.kind}</p>
        <h3 className="text-3xl md:text-4xl font-bold">{project.name}</h3>
        <p className="text-base md:text-lg leading-relaxed text-gray-600 dark:text-gray-400">{project.summary}</p>
        <ul className="space-y-2.5">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-3 text-sm md:text-base text-gray-700 dark:text-gray-300">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {feature}
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-2 pt-1">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 px-2.5 py-1 font-mono text-xs text-gray-700 dark:text-gray-300"
            >
              {tech}
            </li>
          ))}
        </ul>
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black hover:bg-accent-light transition-colors"
        >
          {linkLabel(project.href)} <FiArrowUpRight size={16} />
        </a>
      </div>
    </motion.article>
  );
}

function ClientCard({ project }: { project: Project }) {
  return (
    <motion.a
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col justify-between gap-8 rounded-2xl border border-black/10 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-6 md:p-8 hover:border-accent/60 transition-colors"
    >
      <div className="space-y-3">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent">
          {project.kind}
        </p>
        <h3 className="text-2xl md:text-3xl font-bold">{project.name}</h3>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{project.summary}</p>
      </div>
      <span className="inline-flex items-center justify-between rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-black/30 px-4 py-3 font-mono text-sm group-hover:border-accent/60 transition-colors">
        {hostOf(project.href)}
        <FiArrowUpRight size={18} className="text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </motion.a>
  );
}

export default function Project() {
  return (
    <section id="projectsection" className="scroll-mt-16 px-4 sm:px-8 py-20 md:py-28">
      <SectionHeading index="01" title="Projects" subtitle="What I've built" />

      <div className="mx-auto max-w-6xl space-y-20 md:space-y-28">
        {PERSONAL_PROJECTS.map((project, index) => (
          <FeaturedProject key={project.id} project={project} flip={index % 2 === 1} />
        ))}

        <div>
          <div className="mb-8 border-b border-black/10 dark:border-white/10 pb-4">
            <h3 className="text-2xl md:text-3xl font-bold">Client work</h3>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {CLIENT_PROJECTS.map((project) => (
              <ClientCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>

      <SectionDivider />
    </section>
  );
}
