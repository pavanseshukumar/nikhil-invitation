"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-gradient-to-b from-cream via-blush/10 to-sage/20 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 mb-8"
        >
          {[
            { label: "Home", id: "home" },
            { label: "Save The Date", id: "save-the-date" },
            { label: "Our Story", id: "our-story" },
            { label: "Gallery", id: "gallery" },
            { label: "Schedule", id: "schedule" },
            { label: "Venue", id: "venue" },
            { label: "RSVP", id: "rsvp" },
          ].map((link) => (
            <button
              key={link.id}
              onClick={() =>
                link.id === "home" ? scrollToTop() : scrollToSection(link.id)
              }
              className="font-sans text-sage-dark hover:text-charcoal transition-colors text-sm"
            >
              {link.label}
            </button>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-sage/30 to-transparent mb-8" />

        {/* Heart and Names */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-6"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <p className="font-serif text-2xl text-charcoal">Nikhil</p>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 21C12 21 4 15 4 9C4 6 6 4 8 4C10 4 11 5 12 7C13 5 14 4 16 4C18 4 20 6 20 9C20 15 12 21 12 21Z"
                fill="#FFB6C1"
                opacity="0.6"
              />
              <path
                d="M12 21C12 21 4 15 4 9C4 6 6 4 8 4C10 4 11 5 12 7C13 5 14 4 16 4C18 4 20 6 20 9C20 15 12 21 12 21Z"
                stroke="#D4AF37"
                strokeWidth="1.5"
              />
            </svg>
            <p className="font-serif text-2xl text-charcoal">Maidhili</p>
          </div>
          <p className="font-sans text-sage-dark text-sm">March 21, 2026</p>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mb-6"
        >
          <p className="font-sans text-sage-dark text-sm mb-2">
            For any questions, please contact:
          </p>
          <a
            href="mailto:wedding@example.com"
            className="font-sans text-charcoal hover:text-blush transition-colors text-sm"
          >
            wedding@example.com
          </a>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <p className="font-sans text-sage-dark text-xs">
            © {new Date().getFullYear()} Nikhil & Maidhili. Made with love.
          </p>
        </motion.div>

        {/* Back to Top Button */}
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-blush to-gold text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center z-40"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </motion.button>
      </div>
    </footer>
  );
}
