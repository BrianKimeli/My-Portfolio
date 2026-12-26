"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Cpu, GraduationCap, Code, ArrowUpRight } from "lucide-react";

const timeline = [
  {
    side: "left",
    icon: <Cpu className="w-5 h-5 text-blue-400" />,
    nodeBorder: "border-blue-500/60",
    title: "Software Engineer",
    subtitle: "BURN Manufacturing",
    url: "https://www.burnstoves.com",
    period: "2026 - Present",
    desc: "Building full-stack web, mobile, and connected products that power clean energy solutions, focusing on reliable architecture, scalability, and seamless user experiences.",
  },
  {
    side: "right",
    icon: <Briefcase className="w-5 h-5 text-emerald-400" />,
    nodeBorder: "border-emerald-500/60",
    title: "Software Engineering Intern",
    subtitle: "SmartBS Technologies",
    period: "2025",
    desc: "Worked on production-level Android and web systems, designing scalable features and gaining key insight into the full product evolution lifecycle.",
  },
  {
    side: "left",
    icon: <GraduationCap className="w-5 h-5 text-indigo-400" />,
    nodeBorder: "border-indigo-500/60",
    title: "BSc Software Engineering",
    subtitle: "Zetech University",
    period: "2022 - 2025",
    desc: "Built a solid foundation in algorithms, AI, and system design; discovering how to turn ideas into reliable, efficient, and meaningful software.",
  },
];

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-gray-900 to-gray-950 text-white px-6 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
          <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">
            I’ve always been drawn to how technology transforms ideas into
            reality. What began as curiosity about how computers work, turned
            into a drive to build systems that think, learn, and make life
            easier.
          </p>
        </motion.div>

        {/* Dated Career & Education Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Base vertical rail: left-aligned on mobile, centered on md+ */}
          <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[3px] bg-gray-800/80 rounded-full" />
          {/* Scroll-linked glowing beam */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-blue-500 via-cyan-400 to-purple-500 shadow-[0_0_12px_rgba(59,130,246,0.5)]"
          />

          <div className="space-y-10 md:space-y-14">
            {timeline.map((item) => {
              const offsetX = isDesktop
                ? item.side === "left"
                  ? -60
                  : 60
                : 28;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: offsetX }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  viewport={{ once: false, amount: 0.2 }}
                  className={`relative flex items-start md:items-center ${item.side === "left" ? "md:justify-start" : "md:justify-end"
                    }`}
                >
                  {/* Icon node */}
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                    className={`absolute left-5 md:left-1/2 -translate-x-1/2 top-5 md:top-1/2 md:-translate-y-1/2 w-10 h-10 md:w-11 md:h-11 rounded-full bg-gray-950 flex items-center justify-center z-10 border ${item.nodeBorder} shadow-lg shadow-gray-950/60`}
                  >
                    {item.icon}
                  </motion.div>

                  {/* Card */}
                  <div
                    className={`w-full pl-14 md:pl-0 md:w-[calc(50%-2rem)] ${item.side === "left" ? "md:mr-auto" : "md:ml-auto"
                      }`}
                  >
                    <div className="bg-gray-900/60 border border-gray-800/80 hover:border-blue-500/40 rounded-2xl p-6 md:p-7 backdrop-blur-md transition duration-300">
                      <h3
                        className={`text-xl font-semibold text-white mb-1 ${item.side === "left" ? "md:text-right" : "md:text-left"
                          }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`text-sm text-blue-400 mb-3 ${item.side === "left" ? "md:text-right" : "md:text-left"
                          }`}
                      >
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 hover:text-blue-300 hover:underline underline-offset-4 transition rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                          >
                            {item.subtitle}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          item.subtitle
                        )}
                        {item.period && (
                          <span className="text-gray-500"> · {item.period}</span>
                        )}
                      </p>
                      <p
                        className={`text-gray-300 text-sm sm:text-base leading-relaxed ${item.side === "left" ? "md:text-right" : "md:text-left"
                          }`}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Research and Development Highlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: false, amount: 0.2 }}
          className="max-w-2xl mx-auto mt-14"
        >
          <div className="bg-gray-900/60 border border-amber-500/30 hover:border-amber-400/50 rounded-2xl p-6 md:p-7 backdrop-blur-md transition duration-300 text-center">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-gray-950 border border-amber-500/60 shadow-lg shadow-gray-950/60 mb-4">
              <Code className="w-5 h-5 text-amber-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-1">
              Research and Development
            </h3>
            <p className="text-sm text-blue-400 mb-3">
              ShilingiApp · MatatuTrac · Uwazi254
            </p>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Crafted evolving projects; each shaping how I approach system
              architecture, full-stack design, scalability, and real-world
              problem-solving.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-20 max-w-3xl mx-auto"
        >
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8">
            I&apos;m now exploring how{" "}
            <span className="text-blue-400 font-medium">
              AI, Android, and IoT
            </span>{" "}
            can merge to create connected, intelligent systems that sense,
            learn, and respond to their environment. I actively seek
            opportunities to push these boundaries further.
          </p>
          <a
            href="#skills"
            className="inline-flex items-center justify-center min-h-[44px] bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-medium transition shadow-md shadow-blue-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
          >
            View My Skills
          </a>
        </motion.div>
      </div>
    </section>
  );
}
