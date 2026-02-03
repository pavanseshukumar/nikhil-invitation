"use client";

import { motion } from "framer-motion";
import { FloralDivider } from "./FloralDecoration";

export default function Venue() {
  const venueAddress = "Sample Wedding Venue, Mumbai, India";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    venueAddress
  )}`;

  return (
    <section
      id="venue"
      className="py-20 px-4 bg-gradient-to-b from-ivory via-cream to-blush/10"
    >
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal mb-4">
            Venue & Location
          </h2>
          <p className="font-sans text-sage-dark text-base sm:text-lg">
            Join us at this beautiful location
          </p>
        </motion.div>

        <FloralDivider />

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mt-12">
          {/* Venue Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Main Venue Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-blush/20">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blush to-gold rounded-full flex items-center justify-center text-white">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl text-charcoal mb-2">
                    The Grand Venue
                  </h3>
                  <p className="font-sans text-sage-dark">
                    123 Wedding Street
                    <br />
                    Andheri West
                    <br />
                    Mumbai, Maharashtra 400053
                    <br />
                    India
                  </p>
                </div>
              </div>

              <motion.a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="block w-full bg-gradient-to-r from-sage to-sage-dark text-white font-sans font-medium py-3 px-6 rounded-full text-center shadow-md hover:shadow-lg transition-all duration-300"
              >
                Get Directions
              </motion.a>
            </div>

            {/* Travel Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-sage/20"
            >
              <h4 className="font-serif text-xl text-charcoal mb-4 flex items-center gap-3">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
                Accommodation
              </h4>
              <p className="font-sans text-sage-dark text-sm mb-4">
                We have reserved rooms at nearby hotels for your convenience:
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-gold mt-1"
                  >
                    <path d="M9 11a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm10 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0zM4 13h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5zm16-5a2 2 0 0 1 2 2v2H2v-2a2 2 0 0 1 2-2h16z" />
                  </svg>
                  <div>
                    <p className="font-medium text-charcoal">Hotel Paradise</p>
                    <p className="text-sage-dark">
                      2 km away • Contact: +91 123 456 7890
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-gold mt-1"
                  >
                    <path d="M9 11a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm10 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0zM4 13h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5zm16-5a2 2 0 0 1 2 2v2H2v-2a2 2 0 0 1 2-2h16z" />
                  </svg>
                  <div>
                    <p className="font-medium text-charcoal">Comfort Inn</p>
                    <p className="text-sage-dark">
                      3 km away • Contact: +91 123 456 7891
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Parking Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-champagne/20 backdrop-blur-sm rounded-xl p-4 border border-gold/30"
            >
              <div className="flex items-center gap-3">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-gold"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <p className="font-sans text-sage-dark text-sm">
                  Complimentary valet parking available
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-blush/20 h-full min-h-[400px]">
              {/* Map placeholder with decorative design */}
              <div className="relative h-full rounded-xl overflow-hidden bg-gradient-to-br from-sage/20 via-blush/10 to-champagne/20 flex items-center justify-center">
                <div className="absolute inset-0 opacity-10">
                  <svg
                    width="100%"
                    height="100%"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <pattern
                        id="map-grid"
                        x="0"
                        y="0"
                        width="40"
                        height="40"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 40 0 L 0 0 0 40"
                          fill="none"
                          stroke="#B2C9AB"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#map-grid)" />
                  </svg>
                </div>

                {/* Animated Pin */}
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut" as const,
                  }}
                  className="relative z-10 text-center"
                >
                  <svg
                    width="80"
                    height="80"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="mx-auto"
                  >
                    <path
                      d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                      fill="#FFB6C1"
                      stroke="#D4AF37"
                      strokeWidth="2"
                    />
                    <circle cx="12" cy="10" r="3" fill="#D4AF37" />
                  </svg>
                  <p className="mt-4 font-sans text-charcoal text-sm">
                    Mumbai, India
                  </p>
                </motion.div>

                {/* Click to view full map */}
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-sans text-charcoal hover:bg-white transition-all shadow-md hover:shadow-lg"
                >
                  View Full Map →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
