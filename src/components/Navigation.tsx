"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [showNav, setShowNav] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setShowNav(window.scrollY > 80);
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const sectionIds = ["hero", ...navItems.map((item) => item.href.slice(1))];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === "hero" ? "" : id);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    targetId: string
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    const targetElementId = targetId.substring(1);
    const el = document.getElementById(targetElementId);

    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        if (targetId === "#hero") {
          window.history.pushState(
            "",
            document.title,
            window.location.pathname + window.location.search
          );
          setActiveSection("");
        } else {
          window.location.hash = targetId;
          setActiveSection(targetElementId);
        }
      }, 400);
    } else {
      window.location.href = targetId;
    }
  };

  return (
    <AnimatePresence>
      {showNav && (
        <motion.nav
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed top-0 left-0 right-0 w-full bg-gray-950/80 backdrop-blur-md border-b border-gray-800/80 text-white py-4 shadow-lg z-50"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 flex justify-between items-center">
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, "#hero")}
              className="font-bold text-xl tracking-tight text-blue-400 hover:opacity-90 transition rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              aria-label="Go to top / hero section"
            >
              Brian Kimeli
            </a>

            <ul className="hidden sm:flex gap-6 text-sm font-medium">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`transition relative py-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                        isActive
                          ? "text-blue-400"
                          : "text-gray-300 hover:text-blue-400"
                      }`}
                    >
                      {item.name}
                      {isActive && (
                        <motion.span
                          layoutId="activeNavIndicator"
                          className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-blue-400 rounded-full"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <button
              className="sm:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-white p-2 rounded-md hover:bg-gray-800/80 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="sm:hidden w-full bg-gray-950/95 border-t border-gray-800/80 overflow-hidden"
              >
                <ul className="flex flex-col gap-1 p-4">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.href.slice(1);
                    return (
                      <li key={item.name}>
                        <a
                          href={item.href}
                          onClick={(e) => handleLinkClick(e, item.href)}
                          className={`flex items-center min-h-[44px] py-2 px-3 text-base font-medium rounded-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                            isActive
                              ? "bg-blue-500/10 text-blue-400"
                              : "text-gray-200 hover:bg-gray-800/80"
                          }`}
                        >
                          {item.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
