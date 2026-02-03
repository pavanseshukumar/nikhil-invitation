"use client";

import { motion } from "framer-motion";
import { FloralDivider } from "./FloralDecoration";
import React from "react";

interface Event {
  time: string;
  title: string;
  description: string;
  icon: React.ReactElement;
}

const events: Event[] = [
  {
    time: "4:00 PM",
    title: "Guest Arrival",
    description: "Welcome drinks and light refreshments as you arrive",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    time: "5:00 PM",
    title: "Pre-Wedding Rituals",
    description: "Traditional ceremonies and blessings",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    time: "6:00 PM",
    title: "Wedding Ceremony",
    description: 'The moment we say "I do"',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    time: "7:00 PM",
    title: "Cocktail Hour",
    description: "Enjoy drinks and hors d'oeuvres",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M7 2h10" />
        <path d="M5 6h14" />
        <path d="M12 16v6" />
        <path d="M9 22h6" />
        <path d="M7 6l5 10 5-10" />
      </svg>
    ),
  },
  {
    time: "8:00 PM",
    title: "Dinner Reception",
    description: "A delicious feast awaits",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </svg>
    ),
  },
  {
    time: "9:30 PM",
    title: "Dance & Celebration",
    description: "Let's dance the night away!",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
];

export default function Schedule() {
  return (
    <section
      id="schedule"
      className="py-20 px-4 bg-gradient-to-b from-cream via-blush/5 to-ivory"
    >
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal mb-4">
            Wedding Day Schedule
          </h2>
          <p className="font-sans text-sage-dark text-base sm:text-lg">
            Timeline for our special day
          </p>
        </motion.div>

        <FloralDivider />

        {/* Timeline */}
        <div className="relative mt-16 space-y-6 md:space-y-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 items-start">
                {/* Time Badge */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex-shrink-0 w-full sm:w-auto"
                >
                  <div className="bg-gradient-to-br from-blush to-gold text-white px-3 py-2 sm:px-4 rounded-full sm:min-w-[100px] text-center shadow-md">
                    <p className="font-sans font-medium text-sm">
                      {event.time}
                    </p>
                  </div>
                </motion.div>

                {/* Event Card */}
                <motion.div
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex-1 w-full bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-lg border border-blush/20"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-sage/20 to-blush/20 rounded-full flex items-center justify-center text-charcoal">
                      {event.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-lg sm:text-xl md:text-2xl text-charcoal mb-1 sm:mb-2">
                        {event.title}
                      </h3>
                      <p className="font-sans text-sage-dark text-sm sm:text-base">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Connecting Line */}
              {index < events.length - 1 && (
                <div className="hidden sm:block ml-[50px] h-6 md:h-8 w-0.5 bg-gradient-to-b from-blush/50 to-sage/50 my-2" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-champagne/20 backdrop-blur-sm rounded-lg p-6 border border-gold/30">
            <p className="font-sans text-sage-dark text-sm italic">
              Times are approximate and may vary slightly
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
