"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import profileImg from "../../public/images/profile.jpg";

const GREETING_PREFIX = "Hi, I’m ";
const GREETING_NAME = "Brian Kimeli";
const FULL_GREETING = GREETING_PREFIX + GREETING_NAME;

export default function Hero() {
  const [typedCount, setTypedCount] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setTypedCount(FULL_GREETING.length);
      setShowCursor(false);
      return;
    }

    let current = 0;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      current += 1;
      setTypedCount(current);
      if (current >= FULL_GREETING.length) {
        clearInterval(interval);
        fadeTimer = setTimeout(() => setShowCursor(false), 1200);
      }
    }, 55);

    return () => {
      clearInterval(interval);
      if (fadeTimer) clearTimeout(fadeTimer);
    };
  }, []);

  const typedPrefix = FULL_GREETING.slice(
    0,
    Math.min(typedCount, GREETING_PREFIX.length)
  );
  const typedName =
    typedCount > GREETING_PREFIX.length
      ? FULL_GREETING.slice(GREETING_PREFIX.length, typedCount)
      : "";

  return (
    <section
      id="hero"
      className="min-h-[80vh] md:min-h-screen flex flex-col items-center justify-center
                 bg-gradient-to-b from-gray-950 to-gray-900 text-white
                 px-6 py-16 sm:px-12 md:px-16"
    >
      <div className="flex flex-col sm:flex-row items-center justify-center max-w-6xl w-full">
        {/* Profile Image - immediate paint with subtle studio depth */}
        <motion.div
          initial={{ scale: 0.98 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 sm:mb-0 sm:mr-12 lg:mr-20 flex justify-center w-full sm:w-auto"
        >
          <div className="relative">
            <div className="absolute -inset-3 bg-blue-500/15 blur-2xl rounded-3xl pointer-events-none" />
            <div className="relative w-40 h-48 sm:w-52 sm:h-64 md:w-56 md:h-72 rounded-2xl overflow-hidden ring-1 ring-blue-400/35 shadow-2xl shadow-blue-950/50 bg-gray-900">
              <Image
                src={profileImg}
                alt="Brian Kimeli"
                placeholder="blur"
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 160px, (max-width: 768px) 208px, 224px"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </motion.div>

        {/* Text Content */}
        <div className="text-center sm:text-left max-w-xl w-full">
          <h1
            className="relative text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4"
            aria-label={FULL_GREETING}
          >
            {/* Invisible sizer prevents any layout jump while typing */}
            <span aria-hidden="true" className="invisible select-none">
              {GREETING_PREFIX}
              <span>{GREETING_NAME}</span>
            </span>

            {/* Typed text overlay */}
            <span aria-hidden="true" className="absolute inset-0">
              {typedPrefix}
              <span className="text-blue-400">{typedName}</span>
              <span
                className={`inline-block w-[3px] h-[0.9em] bg-blue-400 ml-1 align-middle transition-opacity duration-500 ${
                  showCursor ? "opacity-100 animate-pulse" : "opacity-0"
                }`}
              />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-400 leading-relaxed mb-8"
          >
            A passionate{" "}
            <span className="text-gray-200 font-semibold">
              Software Engineer
            </span>{" "}
            crafting sleek web and mobile experiences with modern tech and AI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center sm:justify-start gap-3 sm:gap-4"
          >
            <a
              href="#projects"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[44px] bg-blue-500 hover:bg-blue-600 text-white font-medium
                         px-6 py-3 rounded-full transition duration-300 ease-in-out
                         hover:scale-[1.02] shadow-md hover:shadow-lg shadow-blue-500/25
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
            >
              Explore My Work <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#about"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[44px] border border-gray-700 hover:border-blue-400/70 text-gray-300 hover:text-blue-400 font-medium
                         px-6 py-3 rounded-full transition duration-300 ease-in-out hover:bg-gray-800/50
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
            >
              About Me
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: "easeInOut",
                }}
              >
                ↓
              </motion.span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
