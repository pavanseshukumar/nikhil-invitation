"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FloralDivider } from "./FloralDecoration";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function SaveTheDate() {
  const weddingDate = new Date("2026-03-21T18:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [weddingDate]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  const addToGoogleCalendar = () => {
    const title = "Nikhil & Maidhili Wedding";
    const details = "Join us in celebrating our special day!";
    const location = "Mumbai, India";
    const startDate = "20260321T180000";
    const endDate = "20260321T230000";

    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      title
    )}&dates=${startDate}/${endDate}&details=${encodeURIComponent(
      details
    )}&location=${encodeURIComponent(location)}`;
    window.open(url, "_blank");
  };

  return (
    <section
      id="save-the-date"
      className="py-20 px-4 bg-gradient-to-b from-blush/10 via-cream to-ivory"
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
            Save The Date
          </h2>
          <p className="font-sans text-sage-dark text-base sm:text-lg">
            Mark your calendars for our special day
          </p>
        </motion.div>

        <FloralDivider />

        {/* Countdown Timer */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-12"
        >
          {timeUnits.map((unit) => (
            <motion.div
              key={unit.label}
              variants={itemVariants}
              className="text-center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/80 backdrop-blur-sm rounded-lg p-4 sm:p-5 md:p-6 shadow-lg border-2 border-blush/30"
              >
                <div className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal mb-1 sm:mb-2">
                  {unit.value.toString().padStart(2, "0")}
                </div>
                <div className="font-sans text-sage-dark text-xs sm:text-sm uppercase tracking-wider">
                  {unit.label}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Add to Calendar Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addToGoogleCalendar}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blush to-blush-light text-white font-sans font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="group-hover:rotate-12 transition-transform duration-300"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Add to Calendar
          </motion.button>
        </motion.div>

        {/* Wedding Date Display */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-md border border-sage/20">
            <p className="font-serif text-2xl md:text-3xl text-charcoal mb-2">
              March 21, 2026
            </p>
            <p className="font-sans text-sage-dark">6:00 PM</p>
            <p className="font-sans text-sage-dark mt-2">Mumbai, India</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
