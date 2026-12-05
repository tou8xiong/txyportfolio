"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaLightbulb, FaRegLightbulb } from "react-icons/fa6";
import { FiArrowLeft } from "react-icons/fi";
import { useTheme } from "@/component/ThemeProvider";

export default function PageHeader({ title }: { title: string }) {
  const { pagemode, setPagemode } = useTheme();
  const dark = pagemode === "dark";

  return (
    <header className="sticky top-0 z-30 h-[64px] flex items-center justify-between px-4 md:px-8 bg-white/80 dark:bg-[#0d0d0d]/80 backdrop-blur-xl border-b border-black/10 dark:border-white/10">
      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
        >
          <FiArrowLeft size={16} />
          Back
        </Link>
      </div>
      <h1 className="font-semibold text-sm md:text-base tracking-wide">{title}</h1>
      <motion.button
        onClick={() => setPagemode(dark ? "light" : "dark")}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Toggle dark mode"
        className="p-2 rounded-full text-gray-500 dark:text-yellow-400 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
      >
        {dark ? <FaLightbulb size={20} /> : <FaRegLightbulb size={20} />}
      </motion.button>
    </header>
  );
}
