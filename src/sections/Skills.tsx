"use client";
import { motion } from "framer-motion";
import {
  Smartphone,
  Globe,
  Server,
  BrainCircuit,
  Wrench,
} from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

const skillCategories = [
  {
    title: "Android & Mobile Development",
    icon: Smartphone,
    iconColor: "text-emerald-400",
    skills: [
      "Kotlin",
      "Jetpack Compose",
      "KMP (Kotlin Multiplatform)",
      "Room DB",
      "Firebase & Firestore",
      "REST APIs",
      "Flutter",
    ],
    color: "from-green-400 to-emerald-500",
  },
  {
    title: "Web Development",
    icon: Globe,
    iconColor: "text-blue-400",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Payload CMS",
      "TailwindCSS",
      "JavaScript (ES6+)",
    ],
    color: "from-blue-400 to-cyan-500",
  },
  {
    title: "Backend & Databases",
    icon: Server,
    iconColor: "text-purple-400",
    skills: [
      "PostgreSQL",
      "Django",
      "FastAPI",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    color: "from-purple-400 to-indigo-500",
  },
  {
    title: "AI, Machine Learning & Data",
    icon: BrainCircuit,
    iconColor: "text-amber-400",
    skills: [
      "AI Agents",
      "LangGraph",
      "Machine Learning",
      "Data Analysis",
      "Natural Language Processing",
      "Automation Scripts",
    ],
    color: "from-yellow-400 to-orange-500",
  },
  {
    title: "Tools & Workflow",
    icon: Wrench,
    iconColor: "text-rose-400",
    skills: [
      "Git & GitHub",
      "GitHub Actions (CI/CD)",
      "Docker",
      "Vercel",
      "Cloudflare",
      "Linux CLI",
      "Postman",
      "Figma",
    ],
    color: "from-pink-400 to-rose-500",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="pb-24 pt-4 bg-gradient-to-b from-gray-950 to-gray-900 text-white px-6 md:px-12"
    >
      <div className="max-w-4xl mx-auto mb-20 h-px bg-gradient-to-r from-transparent via-gray-800/80 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Technical Skills
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const spanClass =
              index < 3
                ? "lg:col-span-2"
                : index === 4
                  ? "md:col-span-2 lg:col-span-3"
                  : "lg:col-span-3";
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className={`h-full ${spanClass}`}
              >
                <SpotlightCard className="h-full bg-gray-900/60 backdrop-blur-md p-6 sm:p-7 rounded-2xl border border-gray-800/80 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-950/30 hover:-translate-y-1 transition-all duration-300">
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="p-2 rounded-xl bg-gray-800/80 border border-gray-700/70">
                        <Icon className={`w-5 h-5 ${category.iconColor}`} />
                      </div>
                      <h3
                        className={`text-lg font-semibold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}
                      >
                        {category.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ scale: 1.06, y: -1 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 25,
                          }}
                          className="font-mono text-xs sm:text-[13px] bg-gray-800/70 px-3 py-1.5 rounded-full text-gray-300 border border-gray-700/80 hover:border-blue-400/60 hover:text-blue-300 transition-colors cursor-default"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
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
