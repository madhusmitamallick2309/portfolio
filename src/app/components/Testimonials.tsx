"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const staticTestimonials = [
  { id: 1, name: "Asha K.", text: "Great team and fast delivery — highly recommended!" },
  { id: 2, name: "Ravi S.", text: "Designs were clean, modern and easy to use." },
  { id: 3, name: "Neha P.", text: "Support was excellent — they fixed an urgent bug the same day." },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const { theme } = useTheme();

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % staticTestimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  const curr = staticTestimonials[index];

  return (
    <section className="mt-12">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className={`text-2xl font-semibold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>Testimonials</h2>

        <div className="mt-6 relative min-h-[120px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={curr.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5 }}
              className={`p-6 rounded-xl shadow-md ${
                theme === "dark" ? "bg-gray-800 text-gray-100" : "bg-white text-gray-800"
              }`}
            >
              <p className="text-lg">“{curr.text}”</p>
              <p className="mt-3 font-semibold">— {curr.name}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2 mt-4">
            <button onClick={() => setIndex((i) => (i - 1 + staticTestimonials.length) % staticTestimonials.length)} className="px-3 py-1 rounded border">
              Prev
            </button>
            <button onClick={() => setIndex((i) => (i + 1) % staticTestimonials.length)} className="px-3 py-1 rounded border">
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
