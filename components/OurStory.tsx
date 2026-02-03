"use client";

import { motion } from "framer-motion";
import { FloralDivider } from "./FloralDecoration";

interface Milestone {
  year: string;
  title: string;
  description: string;
  side: "left" | "right";
}

const milestones: Milestone[] = [
  {
    year: "2020",
    title: "First Meeting",
    description:
      "Our paths crossed for the first time at a mutual friend's party. Little did we know that this chance encounter would change our lives forever.",
    side: "left",
  },
  {
    year: "2021",
    title: "First Date",
    description:
      "A coffee date that turned into hours of conversation. We talked about dreams, life, and everything in between. It felt like we had known each other forever.",
    side: "right",
  },
  {
    year: "2023",
    title: "The Adventure",
    description:
      "We embarked on our first trip together to the mountains. Between sunrise hikes and starlit conversations, we knew we had found our forever adventure partner.",
    side: "left",
  },
  {
    year: "2025",
    title: "The Proposal",
    description:
      "Under the setting sun at our favorite beach, surrounded by the sound of waves and a heart full of love, the question was asked and answered with tears of joy.",
    side: "right",
  },
  {
    year: "2026",
    title: "Our Wedding",
    description:
      'And now, we\'re ready to start our greatest adventure yet - a lifetime together. Join us as we say "I do" and begin our forever.',
    side: "left",
  },
];

export default function OurStory() {
  return (
    <section
      id="our-story"
      className="py-20 px-4 bg-gradient-to-b from-ivory via-cream to-blush/5"
    >
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal mb-4">
            Our Story
          </h2>
          <p className="font-sans text-sage-dark text-base sm:text-lg">
            The journey of our love
          </p>
        </motion.div>

        <FloralDivider />

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blush via-sage to-gold hidden md:block" />

          {/* Milestones */}
          <div className="space-y-16">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: milestone.side === "left" ? -50 : 50,
                }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center ${
                  milestone.side === "left"
                    ? "md:flex-row-reverse md:text-right"
                    : "md:flex-row md:text-left"
                } flex-col text-center`}
              >
                {/* Content */}
                <div
                  className={`md:w-5/12 ${
                    milestone.side === "left" ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-blush/20"
                  >
                    <div className="inline-block bg-gradient-to-r from-blush to-gold text-white px-4 py-1 rounded-full text-sm font-sans font-medium mb-3">
                      {milestone.year}
                    </div>
                    <h3 className="font-serif text-2xl md:text-3xl text-charcoal mb-3">
                      {milestone.title}
                    </h3>
                    <p className="font-sans text-sage-dark leading-relaxed">
                      {milestone.description}
                    </p>
                  </motion.div>
                </div>

                {/* Center dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                  className="absolute left-1/2 transform -translate-x-1/2 hidden md:block"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blush to-gold shadow-lg border-4 border-cream" />

                  {/* Decorative ring */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1.5, opacity: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    className="absolute top-0 left-0 w-6 h-6 rounded-full bg-blush"
                  />
                </motion.div>

                {/* Spacer for alignment */}
                <div className="md:w-5/12 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Heart decoration */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <svg
            width="60"
            height="60"
            viewBox="0 0 60 60"
            fill="none"
            className="mx-auto"
          >
            <path
              d="M30 52C30 52 8 38 8 22C8 15 13 10 19 10C23 10 27 12 30 16C33 12 37 10 41 10C47 10 52 15 52 22C52 38 30 52 30 52Z"
              fill="#FFB6C1"
              opacity="0.6"
            />
            <path
              d="M30 52C30 52 8 38 8 22C8 15 13 10 19 10C23 10 27 12 30 16C33 12 37 10 41 10C47 10 52 15 52 22C52 38 30 52 30 52Z"
              stroke="#D4AF37"
              strokeWidth="2"
              opacity="0.8"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
