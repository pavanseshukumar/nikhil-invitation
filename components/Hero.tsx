"use client";

import { motion } from "framer-motion";
import FloralDecoration from "./FloralDecoration";

export default function Hero() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 },
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const letterAnimation = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
  };

  const scrollIndicatorAnimation = {
    y: [0, 10, 0],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-cream via-ivory to-blush/10 px-4">
      {/* Floral Decorations */}
      <FloralDecoration position="top-left" />
      <FloralDecoration position="top-right" />
      <FloralDecoration position="bottom-left" />
      <FloralDecoration position="bottom-right" />

      {/* Main Content */}
      <div className="container mx-auto text-center z-20">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerChildren}
          className="space-y-8"
        >
          {/* "Together with their families" */}
          <motion.p
            variants={fadeInUp}
            className="text-sage-dark font-sans text-sm md:text-base tracking-widest uppercase"
          >
            Together with their families
          </motion.p>

          {/* Couple Names */}
          <div className="space-y-4">
            <motion.h1
              variants={staggerChildren}
              initial="initial"
              animate="animate"
              className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-charcoal"
            >
              {"Nikhil".split("").map((letter, index) => (
                <motion.span
                  key={`nikhil-${index}`}
                  variants={letterAnimation}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </motion.h1>

            <motion.div
              variants={fadeInUp}
              transition={{ delay: 0.4 }}
              className="text-gold text-3xl sm:text-4xl md:text-5xl font-serif"
            >
              &
            </motion.div>

            <motion.h1
              variants={staggerChildren}
              initial="initial"
              animate="animate"
              className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-charcoal"
            >
              {"Maidhili".split("").map((letter, index) => (
                <motion.span
                  key={`maidhili-${index}`}
                  variants={letterAnimation}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </motion.h1>
          </div>

          {/* Invitation Text */}
          <motion.p
            variants={fadeInUp}
            transition={{ delay: 0.8 }}
            className="text-sage-dark font-sans text-sm md:text-base tracking-widest uppercase mt-8"
          >
            Invite you to celebrate their wedding
          </motion.p>

          {/* Date */}
          <motion.div
            variants={fadeInUp}
            transition={{ delay: 1 }}
            className="mt-8"
          >
            <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-charcoal mb-2">
              March 21, 2026
            </p>
            <p className="font-sans text-sage-dark text-base sm:text-lg">
              Mumbai, India
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={scrollIndicatorAnimation}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div
          className="flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => {
            document
              .getElementById("save-the-date")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <p className="text-sage-dark text-xs tracking-wider uppercase">
            Scroll
          </p>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-sage-dark"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
