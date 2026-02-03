"use client";

import { motion } from "framer-motion";

interface FloralDecorationProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
  animate?: boolean;
}

export default function FloralDecoration({
  position = "top-left",
  className = "",
  animate = true,
}: FloralDecorationProps) {
  const positionClasses = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0 rotate-90",
    "bottom-left": "bottom-0 left-0 -rotate-90",
    "bottom-right": "bottom-0 right-0 rotate-180",
  };

  const floatAnimation = animate
    ? {
        y: [0, -10, 0],
        rotate: [0, 2, 0],
        transition: {
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      }
    : undefined;

  return (
    <motion.div
      className={`absolute ${positionClasses[position]} pointer-events-none z-10 scale-50 sm:scale-75 md:scale-100 ${className}`}
      animate={floatAnimation}
    >
      <svg
        width="200"
        height="200"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-20 sm:opacity-25 md:opacity-30"
      >
        {/* Main flower */}
        <g>
          {/* Petals */}
          <ellipse
            cx="50"
            cy="30"
            rx="20"
            ry="30"
            fill="#FFB6C1"
            opacity="0.7"
          />
          <ellipse
            cx="70"
            cy="50"
            rx="20"
            ry="30"
            fill="#FFC0CB"
            opacity="0.7"
            transform="rotate(60 70 50)"
          />
          <ellipse
            cx="50"
            cy="70"
            rx="20"
            ry="30"
            fill="#FFB6C1"
            opacity="0.7"
            transform="rotate(120 50 70)"
          />
          <ellipse
            cx="30"
            cy="50"
            rx="20"
            ry="30"
            fill="#FFC0CB"
            opacity="0.7"
            transform="rotate(-60 30 50)"
          />

          {/* Center */}
          <circle cx="50" cy="50" r="12" fill="#D4AF37" opacity="0.8" />
          <circle cx="50" cy="50" r="8" fill="#F0E68C" opacity="0.9" />
        </g>

        {/* Leaves */}
        <g>
          <path
            d="M 20 80 Q 10 100 15 120 Q 20 110 20 80"
            fill="#B2C9AB"
            opacity="0.6"
          />
          <path
            d="M 80 20 Q 100 10 120 15 Q 110 20 80 20"
            fill="#8FA88E"
            opacity="0.6"
          />
          <path
            d="M 30 100 Q 20 120 25 140"
            stroke="#8FA88E"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
          <path
            d="M 100 30 Q 120 20 140 25"
            stroke="#B2C9AB"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
        </g>

        {/* Small decorative flowers */}
        <g opacity="0.5">
          <circle cx="120" cy="80" r="8" fill="#FFC0CB" />
          <circle cx="120" cy="80" r="4" fill="#F0E68C" />

          <circle cx="80" cy="120" r="6" fill="#FFB6C1" />
          <circle cx="80" cy="120" r="3" fill="#D4AF37" />
        </g>

        {/* Vine/stem accents */}
        <path
          d="M 50 50 Q 80 90 100 100 Q 120 110 140 100"
          stroke="#B2C9AB"
          strokeWidth="2"
          fill="none"
          opacity="0.4"
        />
      </svg>
    </motion.div>
  );
}

// Simple divider with floral elements
export function FloralDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center my-12 ${className}`}>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4"
      >
        <div className="h-px w-20 bg-gradient-to-r from-transparent via-sage to-transparent" />
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="3" fill="#D4AF37" />
          <circle cx="20" cy="12" r="4" fill="#FFB6C1" opacity="0.6" />
          <circle cx="28" cy="20" r="4" fill="#FFC0CB" opacity="0.6" />
          <circle cx="20" cy="28" r="4" fill="#FFB6C1" opacity="0.6" />
          <circle cx="12" cy="20" r="4" fill="#FFC0CB" opacity="0.6" />
        </svg>
        <div className="h-px w-20 bg-gradient-to-r from-transparent via-sage to-transparent" />
      </motion.div>
    </div>
  );
}
