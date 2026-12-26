"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Copy, Check, MessageCircle } from "lucide-react";

const CONTACT_EMAIL = "briankimeli06@gmail.com";
const WHATSAPP_NUMBER = "254746144228";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
      setTimeout(() => setCopyError(false), 3000);
    }
  }

  return (
    <section
      id="contact"
      className="relative pb-24 pt-4 bg-gradient-to-b from-gray-900 to-gray-950 text-white px-6 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto mb-20 h-px bg-gradient-to-r from-transparent via-gray-800/80 to-transparent" />

      {/* Glow Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[560px] h-[560px] bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Let’s Connect
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            I’m always down to chat. Whether you’re looking to hire a developer,
            want to ask about my projects, or just want to say hello, feel free
            to drop a line.
          </p>
        </motion.div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          viewport={{ once: true }}
          className="bg-gray-900/60 border border-gray-800/80 rounded-3xl shadow-2xl p-8 backdrop-blur-md flex flex-col gap-7"
        >
          {/* Buttons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 justify-center">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-full transition shadow-md shadow-blue-500/20 w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
            >
              <Mail className="w-4 h-4" /> Email Me
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full border transition w-full sm:w-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950 ${
                copied
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                  : "bg-gray-800/80 hover:bg-gray-700/80 text-gray-200 border-gray-700"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" /> Copy Email
                </>
              )}
            </button>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-full transition w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>

          {copyError && (
            <p className="text-center text-sm text-amber-400">
              Could not copy automatically - reach me at{" "}
              <span className="font-mono">{CONTACT_EMAIL}</span>
            </p>
          )}

          {/* Socials */}
          <div className="flex justify-center gap-4 pt-2">
            <a
              href="https://github.com/BrianKimeli"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-3 rounded-full bg-gray-800/80 border border-gray-700/70 hover:border-blue-500/40 hover:bg-blue-500/10 text-gray-300 hover:text-blue-400 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>

            <a
              href="https://linkedin.com/in/briankimeli"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-3 rounded-full bg-gray-800/80 border border-gray-700/70 hover:border-blue-500/40 hover:bg-blue-500/10 text-gray-300 hover:text-blue-400 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Copyright Footer */}
        <div className="mt-10 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Brian Kimeli - Finesse
        </div>
      </div>
    </section>
  );
}
