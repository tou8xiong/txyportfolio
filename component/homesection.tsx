"use client";
import Image from "next/image";
import Myimage from "@/public/mypicture.png";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa6";
import { FiArrowDown, FiDownload, FiMail, FiMapPin } from "react-icons/fi";
import { motion } from "framer-motion";
import { fadeLeft, scaleIn, stagger } from "@/lib/variants";
import { PROFILE, SOCIAL_LINKS } from "@/lib/data";

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  facebook: FaFacebook,
  mail: FiMail,
};

export default function HomeSection() {
  return (
    <section
      id="homesection"
      className="relative flex min-h-[calc(100vh-64px)] items-center overflow-hidden px-4 sm:px-8 py-16 -mt-[64px] pt-[110px]"
    >
      <div aria-hidden className="grid-bg absolute inset-0 pointer-events-none" />
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px] pointer-events-none"
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.15fr_0.85fr]"
      >
        <motion.div variants={fadeLeft} className="order-2 md:order-1 text-center md:text-left">

          <p className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 px-4 py-1.5 font-mono text-xs tracking-wider text-gray-600 dark:text-gray-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Open to full-time roles
          </p>
          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02]">
            Hi, I&apos;m{" "}
            <span className="bg-linear-to-r from-accent via-accent-light to-accent-violet bg-clip-text text-transparent">
              {PROFILE.shortName}
            </span>
          </h1>
          <h2 className="mt-4 text-xl sm:text-2xl lg:text-3xl font-medium text-gray-700 dark:text-gray-300">
            {PROFILE.title}
          </h2>

          <p className="mt-6 max-w-xl mx-auto md:mx-0 text-base md:text-lg leading-relaxed text-gray-600 dark:text-gray-400">
            {PROFILE.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <button
              onClick={() => document.getElementById("projectsection")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black hover:bg-accent-light transition-colors"
            >
              View projects <FiArrowDown size={16} />
            </button>
            <a
              href={PROFILE.cvHref}
              download="Xiong CV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 dark:border-white/15 px-6 py-3 text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
            >
              <FiDownload size={16} /> Download CV
            </a>
            <div className="flex items-center gap-2 pl-1">
              {SOCIAL_LINKS.map(({ href, label, icon }) => {
                const Icon = iconMap[icon];
                return (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-black/10 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-accent hover:text-accent transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <dl className="mt-10 grid max-w-md mx-auto md:mx-0 grid-cols-3 gap-4 border-t border-black/10 dark:border-white/10 pt-6">
            {PROFILE.highlights.map(({ value, label }) => (
              <div key={label}>
                <dt className="font-display text-xl md:text-2xl font-semibold">{value}</dt>
                <dd className="mt-1 text-xs text-gray-500 dark:text-gray-400">{label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div variants={scaleIn} className="order-1 md:order-2 relative mx-auto w-full max-w-xs md:max-w-sm">
          <div className="absolute -inset-3 rounded-[2rem] bg-linear-to-br from-accent/40 via-transparent to-accent-violet/40 blur-2xl" />
          <div className="relative rounded-[2rem] border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/5 p-2 backdrop-blur">
            <Image
              src={Myimage}
              alt={`${PROFILE.name} profile photo`}
              className="w-full rounded-[1.5rem] object-cover"
              priority
            />
          </div>
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -left-4 flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616] px-4 py-2.5 shadow-xl"
          >
            <FiMapPin className="text-accent" size={16} />
            <span className="text-sm font-medium">Vientiane, Laos</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
