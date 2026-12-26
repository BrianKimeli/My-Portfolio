"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Play } from "lucide-react";
import Image from "next/image";
import SpotlightCard from "@/components/SpotlightCard";
import shilingiIcon from "../../public/images/shilingi.png";

const projects = [
  {
    title: "Shilingi",
    description:
      "An offline-first personal finance app that automatically parses M-Pesa transaction SMS on-device, instantly turning raw financial messages into clean, actionable spending insights and interactive charts.",
    tech: ["Kotlin", "Jetpack Compose", "Room DB", "MVVM Architecture"],
    link: "https://play.google.com/store/apps/details?id=com.finesse.shilingi",
    isPlayStore: true,
  },
  {
    title: "Uwazi254",
    description:
      "Transparency-focused web platform built with Django and TypeScript to display open data interactively.",
    tech: ["Django", "TypeScript", "PostgreSQL"],
    link: "https://github.com/BrianKimeli/Uwazi254",
    isPlayStore: false,
  },
  {
    title: "EchoSpace",
    description:
      "An AI-driven social hub that curates discussions, analyzes sentiment, and generates factual content.",
    tech: ["React", "Node.js", "AI", "TailwindCSS"],
    link: "https://github.com/BrianKimeli/echospace",
    isPlayStore: false,
  },
  {
    title: "MatatuTrac",
    description:
      "A real-time Android app for tracking matatus using live GPS data and route analytics.",
    tech: ["Kotlin", "Firebase", "Google Maps API"],
    link: "https://github.com/BrianKimeli/MatatuTrac",
    isPlayStore: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="pb-24 pt-4 bg-gray-950 text-white px-6">
      <div className="max-w-4xl mx-auto mb-20 h-px bg-gradient-to-r from-transparent via-gray-800/80 to-transparent" />

      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <SpotlightCard
                className={`group h-full bg-gray-900/60 p-6 sm:p-7 rounded-2xl border backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${
                  project.isPlayStore
                    ? "border-blue-500/35 hover:border-blue-400/70"
                    : "border-gray-800/80 hover:border-blue-500/40"
                }`}
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    {project.isPlayStore && (
                      <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl overflow-hidden bg-gray-950 ring-1 ring-white/10 shadow-md">
                        <Image
                          src={shilingiIcon}
                          alt="Shilingi app icon"
                          width={56}
                          height={56}
                          sizes="56px"
                          placeholder="blur"
                          className="object-contain w-full h-full"
                        />
                      </div>
                    )}
                    <h3 className="text-2xl font-semibold text-blue-400">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs bg-gray-800/80 border border-gray-700/70 px-2.5 py-1 rounded-full text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-blue-400 hover:text-blue-300 transition w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
                >
                  {project.isPlayStore ? (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Github className="w-4 h-4" />
                  )}
                  <span>View Project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
