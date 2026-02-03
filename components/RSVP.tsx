"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FloralDivider } from "./FloralDecoration";

interface RSVPFormData {
  name: string;
  email: string;
  phone: string;
  guests: number;
  attending: "yes" | "no" | "";
  dietary: string;
  message: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

export default function RSVP() {
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<RSVPFormData>({
    defaultValues: {
      guests: 1,
      attending: "",
      dietary: "",
      message: "",
    },
  });

  const attending = watch("attending");

  const onSubmit = async (data: RSVPFormData) => {
    setSubmitStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit RSVP");
      }

      setSubmitStatus("success");
      reset();

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus("idle");
      }, 5000);
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(
        "Something went wrong. Please try again or contact us directly."
      );
    }
  };

  return (
    <section
      id="rsvp"
      className="py-20 px-4 bg-gradient-to-b from-blush/10 via-ivory to-cream"
    >
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal mb-4">
            RSVP
          </h2>
          <p className="font-sans text-sage-dark text-base sm:text-lg">
            We'd love to celebrate with you
          </p>
        </motion.div>

        <FloralDivider />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 md:p-12 shadow-xl border border-blush/20 mt-12"
        >
          {submitStatus === "success" ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
                className="w-20 h-20 bg-gradient-to-br from-sage to-sage-dark rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </motion.div>
              <h3 className="font-serif text-3xl text-charcoal mb-4">
                Thank You!
              </h3>
              <p className="font-sans text-sage-dark text-lg">
                We've received your RSVP and can't wait to celebrate with you!
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Attendance Radio */}
              <div>
                <label className="block font-serif text-lg sm:text-xl text-charcoal mb-3 sm:mb-4">
                  Will you be attending? <span className="text-blush">*</span>
                </label>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <label className="flex-1">
                    <input
                      type="radio"
                      value="yes"
                      {...register("attending", {
                        required: "Please select an option",
                      })}
                      className="sr-only peer"
                    />
                    <div className="cursor-pointer border-2 border-sage/30 rounded-lg p-3 sm:p-4 text-center transition-all peer-checked:border-sage peer-checked:bg-sage/10 hover:border-sage/50">
                      <p className="font-sans font-medium text-charcoal text-sm sm:text-base">
                        Joyfully Accept
                      </p>
                    </div>
                  </label>
                  <label className="flex-1">
                    <input
                      type="radio"
                      value="no"
                      {...register("attending", {
                        required: "Please select an option",
                      })}
                      className="sr-only peer"
                    />
                    <div className="cursor-pointer border-2 border-sage/30 rounded-lg p-3 sm:p-4 text-center transition-all peer-checked:border-sage peer-checked:bg-sage/10 hover:border-sage/50">
                      <p className="font-sans font-medium text-charcoal text-sm sm:text-base">
                        Regretfully Decline
                      </p>
                    </div>
                  </label>
                </div>
                {errors.attending && (
                  <p className="text-blush text-sm mt-2">
                    {errors.attending.message}
                  </p>
                )}
              </div>

              {/* Name */}
              <div>
                <label className="block font-sans text-charcoal mb-2">
                  Full Name <span className="text-blush">*</span>
                </label>
                <input
                  type="text"
                  {...register("name", { required: "Name is required" })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-sage/30 focus:border-sage focus:outline-none transition-colors bg-white/50"
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="text-blush text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block font-sans text-charcoal mb-2">
                  Email Address <span className="text-blush">*</span>
                </label>
                <input
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-sage/30 focus:border-sage focus:outline-none transition-colors bg-white/50"
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="text-blush text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block font-sans text-charcoal mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  {...register("phone")}
                  className="w-full px-4 py-3 rounded-lg border-2 border-sage/30 focus:border-sage focus:outline-none transition-colors bg-white/50"
                  placeholder="+91 1234567890"
                />
              </div>

              {/* Number of Guests (only if attending) */}
              {attending === "yes" && (
                <>
                  <div>
                    <label className="block font-sans text-charcoal mb-2">
                      Number of Guests <span className="text-blush">*</span>
                    </label>
                    <select
                      {...register("guests", { required: attending === "yes" })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-sage/30 focus:border-sage focus:outline-none transition-colors bg-white/50"
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dietary Restrictions */}
                  <div>
                    <label className="block font-sans text-charcoal mb-2">
                      Dietary Restrictions or Allergies
                    </label>
                    <input
                      type="text"
                      {...register("dietary")}
                      className="w-full px-4 py-3 rounded-lg border-2 border-sage/30 focus:border-sage focus:outline-none transition-colors bg-white/50"
                      placeholder="e.g., Vegetarian, Nut allergy"
                    />
                  </div>
                </>
              )}

              {/* Message */}
              <div>
                <label className="block font-sans text-charcoal mb-2">
                  Special Message (Optional)
                </label>
                <textarea
                  {...register("message")}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border-2 border-sage/30 focus:border-sage focus:outline-none transition-colors bg-white/50 resize-none"
                  placeholder="Send us your best wishes..."
                />
              </div>

              {/* Error Message */}
              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-blush/10 border border-blush/30 rounded-lg p-4"
                >
                  <p className="text-blush text-sm">{errorMessage}</p>
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={submitStatus === "loading"}
                whileHover={{ scale: submitStatus === "loading" ? 1 : 1.02 }}
                whileTap={{ scale: submitStatus === "loading" ? 1 : 0.98 }}
                className="w-full bg-gradient-to-r from-blush to-blush-light text-white font-sans font-medium py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitStatus === "loading" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  "Send RSVP"
                )}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
