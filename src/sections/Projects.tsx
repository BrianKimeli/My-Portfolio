"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Globe, Play } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import SpotlightCard from "@/components/SpotlightCard";
import shilingiIcon from "../../public/images/shilingi.png";
import shilingiTimesBanner from "../../public/images/shilingi-times-banner.png";
import matatuTracIcon from "../../public/images/matatutrac.jpg";

type ProjectKind = "web" | "play" | "github";

const projects: Array<{
  title: string;
  description: string;
  tech: string[];
  link: string;
  linkLabel: string;
  kind: ProjectKind;
  icon?: StaticImageData;
  iconAlt?: string;
  footerBadge?: StaticImageData;
  footerBadgeAlt?: string;
}> = [
    {
      title: "Shilingi",
      description:
        "An offline-first finance app that automatically tracks M-Pesa spending, budgets, and savings goals, and supports shared Chama groups with real-time contribution tracking.",
      tech: ["Kotlin", "Jetpack Compose", "Room DB", "Hilt", "Cloud Firestore"],
      link: "https://play.google.com/store/apps/details?id=com.finesse.shilingi",
      linkLabel: "View on Google Play Store",
      kind: "play",
      icon: shilingiIcon,
      iconAlt: "Shilingi app icon",
    },
    {
      title: "The Shilingi Times",
      description:
        "An East African finance publication at shilingi.net powered by an editorial CMS for publishing articles, managing writers and categories, reader comments, newsletters, and RSS feeds.",
      tech: ["Next.js", "Payload CMS", "TypeScript", "PostgreSQL", "TailwindCSS"],
      link: "https://shilingi.net",
      linkLabel: "Visit shilingi.net",
      kind: "web",
      footerBadge: shilingiTimesBanner,
      footerBadgeAlt: "The Shilingi Times masthead",
    },
    {
      title: "Uwazi254",
      description:
        "A civic accountability platform where citizens report public service issues by local authorities or governments, track progress openly, and give administrators live analytics and management dashboards.",
      tech: ["Django", "React", "TypeScript", "PostgreSQL"],
      link: "https://github.com/BrianKimeli/Uwazi254",
      linkLabel: "View Code on GitHub",
      kind: "github",
    },
    {
      title: "MatatuTrac",
      description:
        "An Android app connected to physical GPS trackers on real matatus, streaming live vehicle locations, speed, and routes to a real-time map and fleet dashboard.",
      tech: [
        "Kotlin",
        "Jetpack Compose",
        "IoT / GPS",
        "Traccar API",
        "WebSockets",
        "OpenStreetMap",
      ],
      link: "https://github.com/BrianKimeli/MatatuTrac",
      linkLabel: "View Code on GitHub",
      kind: "github",
      icon: matatuTracIcon,
      iconAlt: "MatatuTrac logo",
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
          {projects.map((project, index) => {
            const isLive = project.kind === "web" || project.kind === "play";
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="h-full"
              >
                <SpotlightCard
                  className={`group h-full bg-gray-900/60 p-6 sm:p-7 rounded-2xl border backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${isLive
                    ? "border-blue-500/35 hover:border-blue-400/70"
                    : "border-gray-800/80 hover:border-blue-500/40"
                    }`}
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-3">
                      {project.icon && (
                        <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl overflow-hidden bg-gray-950 ring-1 ring-white/10 shadow-md">
                          <Image
                            src={project.icon}
                            alt={project.iconAlt ?? `${project.title} logo`}
                            width={56}
                            height={56}
                            sizes="56px"
                            placeholder="blur"
                            className="object-cover w-full h-full"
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

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-sm font-medium border transition w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950 ${isLive
                        ? "bg-blue-500/15 hover:bg-blue-500/25 border-blue-400/35 hover:border-blue-400/60 text-blue-300 hover:text-white"
                        : "bg-gray-800/70 hover:bg-gray-800 border-gray-700/80 hover:border-blue-400/50 text-gray-200 hover:text-blue-300"
                        }`}
                    >
                      {project.kind === "play" ? (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      ) : project.kind === "web" ? (
                        <Globe className="w-4 h-4" />
                      ) : (
                        <Github className="w-4 h-4" />
                      )}
                      <span>{project.linkLabel}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    {project.footerBadge && (
                      <div className="h-11 rounded-lg overflow-hidden ring-1 ring-white/15 shadow-md bg-[#fafaf5] opacity-90 group-hover:opacity-100 transition duration-300">
                        <Image
                          src={project.footerBadge}
                          alt={project.footerBadgeAlt ?? `${project.title} banner`}
                          height={44}
                          sizes="180px"
                          placeholder="blur"
                          className="h-full w-auto object-contain"
                        />
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
