"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaLightbulb, FaRegLightbulb, FaLinkedin, FaGithub } from "react-icons/fa6";
import { FiChevronDown, FiMail, FiMenu, FiPhone, FiX } from "react-icons/fi";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from "@/lib/data";
import { useTheme } from "@/component/ThemeProvider";

const MORE_LINKS = [
  { label: "Experience Work", href: "/experience" },
];

const CONTACT_ROWS = [
  { icon: FiMail, label: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: FiPhone, label: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, "")}` },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: SOCIAL_LINKS.find((link) => link.icon === "linkedin")?.href ?? "#",
  },
  { icon: FaGithub, label: "GitHub", href: SOCIAL_LINKS.find((link) => link.icon === "github")?.href ?? "#" },
];

const navButtonClass =
  "relative text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors";

export default function Header() {
  const { pagemode, setPagemode } = useTheme();
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dark = pagemode === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scrollTo = useCallback((targetId: string) => {
    setMobileOpen(false);
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const themeToggle = (
    <motion.button
      onClick={() => setPagemode(dark ? "light" : "dark")}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle dark mode"
      className="p-2 rounded-full text-gray-500 dark:text-yellow-400 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
    >
      {dark ? <FaLightbulb size={20} /> : <FaRegLightbulb size={20} />}
    </motion.button>
  );

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`sticky top-0 z-50 h-[64px] w-full flex items-center justify-between px-4 md:px-8 backdrop-blur-xl transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/80 dark:bg-[#0d0d0d]/80 border-black/10 dark:border-white/10"
            : "bg-transparent border-transparent"
        }`}
      >
        <button onClick={() => scrollTo("homesection")} aria-label="Home" className="font-display text-xl font-semibold tracking-tight">
          {PROFILE.shortName}
        </button>

        <nav className="hidden md:flex gap-8 items-center">
          {NAV_LINKS.map(({ label, targetId }) => (
            <button key={targetId} onClick={() => scrollTo(targetId)} className={`${navButtonClass} group`}>
              {label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <div
            className="relative"
            onMouseEnter={() => {
              if (moreTimer.current) clearTimeout(moreTimer.current);
              setMoreOpen(true);
            }}
            onMouseLeave={() => {
              moreTimer.current = setTimeout(() => setMoreOpen(false), 120);
            }}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-light transition-colors">
              More About Me
              <FiChevronDown size={14} className={`transition-transform ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] shadow-xl overflow-hidden"
                >
                  {MORE_LINKS.map(({ label, href }) => (
                    <Link
                      key={href}
                      href={href}
                      className="block px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-accent/10 hover:text-accent transition-colors"
                    >
                      {label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {themeToggle}
          <motion.button
            onClick={() => setContactOpen((open) => !open)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="px-5 py-2 rounded-full text-sm font-semibold bg-accent text-black hover:bg-accent-light transition-colors"
          >
            Contact
          </motion.button>
        </div>

        <div className="flex md:hidden items-center gap-1">
          {themeToggle}
          <button
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {contactOpen && (
          <>
            <div onClick={() => setContactOpen(false)} className="fixed inset-0 z-40" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="fixed top-[72px] right-4 md:right-8 z-50 w-[calc(100vw-2rem)] max-w-xs rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#141414] p-4 shadow-2xl"
            >
              <ul className="space-y-1">
                {CONTACT_ROWS.map(({ icon: Icon, label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-accent/10 hover:text-accent transition-colors"
                    >
                      <Icon size={16} className="shrink-0" />
                      <span className="truncate">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[64px] left-0 right-0 z-40 bg-white dark:bg-[#0d0d0d] border-b border-black/10 dark:border-white/10 shadow-xl md:hidden"
          >
            <nav className="flex flex-col px-6 py-4">
              {NAV_LINKS.map(({ label, targetId }) => (
                <button
                  key={targetId}
                  onClick={() => scrollTo(targetId)}
                  className="text-left text-lg font-medium py-3 border-b border-black/10 dark:border-white/10 hover:text-accent transition-colors"
                >
                  {label}
                </button>
              ))}
              {MORE_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium py-3 border-b border-black/10 dark:border-white/10 text-accent"
                >
                  {label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setContactOpen(true);
                }}
                className="mt-4 w-full py-3 rounded-full text-base font-semibold bg-accent text-black"
              >
                Contact
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
