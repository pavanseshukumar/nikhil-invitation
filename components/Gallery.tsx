"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FloralDivider } from "./FloralDecoration";

// Placeholder images - can be replaced with actual photos
const photos = [
  { id: 1, alt: "Couple photo 1", placeholder: "/images/photo1.jpg" },
  { id: 2, alt: "Couple photo 2", placeholder: "/images/photo2.jpg" },
  { id: 3, alt: "Couple photo 3", placeholder: "/images/photo3.jpg" },
  { id: 4, alt: "Couple photo 4", placeholder: "/images/photo4.jpg" },
  { id: 5, alt: "Couple photo 5", placeholder: "/images/photo5.jpg" },
  { id: 6, alt: "Couple photo 6", placeholder: "/images/photo6.jpg" },
  { id: 7, alt: "Couple photo 7", placeholder: "/images/photo7.jpg" },
  { id: 8, alt: "Couple photo 8", placeholder: "/images/photo8.jpg" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const handlePrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage === 0 ? photos.length - 1 : selectedImage - 1
      );
    }
  };

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage === photos.length - 1 ? 0 : selectedImage + 1
      );
    }
  };

  return (
    <section
      id="gallery"
      className="py-20 px-4 bg-gradient-to-b from-blush/5 via-ivory to-cream"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal mb-4">
            Our Memories
          </h2>
          <p className="font-sans text-sage-dark text-base sm:text-lg">
            Moments we've cherished together
          </p>
        </motion.div>

        <FloralDivider />

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4 mt-12">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className={`relative cursor-pointer overflow-hidden rounded-lg shadow-md ${
                index % 5 === 0 ? "md:row-span-2" : ""
              }`}
              onClick={() => setSelectedImage(index)}
            >
              <div className="aspect-square bg-gradient-to-br from-blush/20 via-sage/20 to-champagne/20 flex items-center justify-center relative overflow-hidden group">
                {/* Placeholder with decorative pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-blush/30 to-sage/30" />
                <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                  <svg
                    width="100%"
                    height="100%"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <pattern
                        id={`pattern-${photo.id}`}
                        x="0"
                        y="0"
                        width="40"
                        height="40"
                        patternUnits="userSpaceOnUse"
                      >
                        <circle
                          cx="20"
                          cy="20"
                          r="2"
                          fill="#FFB6C1"
                          opacity="0.5"
                        />
                      </pattern>
                    </defs>
                    <rect
                      width="100%"
                      height="100%"
                      fill={`url(#pattern-${photo.id})`}
                    />
                  </svg>
                </div>

                {/* Icon */}
                <div className="relative z-10 text-center">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-charcoal/40 group-hover:text-charcoal/60 transition-colors mx-auto"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <p className="text-xs text-charcoal/40 mt-2 font-sans">
                    Photo {photo.id}
                  </p>
                </div>

                {/* Hover overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent flex items-end justify-center pb-4"
                >
                  <p className="text-white text-sm font-sans">Click to view</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white hover:text-blush transition-colors z-10"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevious();
                }}
                className="absolute left-4 text-white hover:text-blush transition-colors z-10"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 text-white hover:text-blush transition-colors z-10"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <motion.div
                key={selectedImage}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl max-h-[80vh] bg-gradient-to-br from-blush/20 via-sage/20 to-champagne/20 rounded-lg flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-12 text-center">
                  <svg
                    width="120"
                    height="120"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                    className="mx-auto opacity-50"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <p className="text-white mt-4 font-sans">
                    {photos[selectedImage].alt}
                  </p>
                  <p className="text-white/60 text-sm mt-2 font-sans">
                    (Replace with actual photos)
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
