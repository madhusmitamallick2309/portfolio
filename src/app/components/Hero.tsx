// "use client";
// import React from "react";
// import { motion } from "framer-motion";
// import { useTheme } from "../context/ThemeContext";

// export default function Hero() {
//   const { theme } = useTheme();

//   return (
//     <section
//       className={`relative w-full py-24 ${
//         theme === "dark"
//           ? "bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white"
//           : "bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white"
//       }`}
//     >
//       <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
//         {/* --- Heading --- */}
//         <motion.h1
//           initial={{ y: -20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.6 }}
//           className="text-4xl md:text-6xl font-extrabold leading-tight"
//         >
//           XYZ Innovations
//         </motion.h1>

//         {/* --- Tagline --- */}
//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.25, duration: 0.6 }}
//           className="mt-4 text-lg md:text-xl max-w-3xl mx-auto"
//         >
//           Building beautiful, performant, and accessible web experiences — fast.
//         </motion.p>

//         {/* --- Button --- */}
//         <motion.div
//           whileHover={{ scale: 1.03 }}
//           whileTap={{ scale: 0.97 }}
//           className="mt-8 inline-block"
//         >
//           <a
//             href="#contact"
//             className="inline-block px-8 py-3 rounded-full bg-white text-indigo-600 font-semibold shadow-lg hover:shadow-xl transition"
//           >
//             Get in touch
//           </a>
//         </motion.div>
//       </div>

//       {/* --- Floating Glow Effects --- */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <motion.div
//           animate={{ y: [0, -10, 0] }}
//           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//           className="hidden md:block absolute top-20 left-10 w-24 h-24 rounded-full opacity-30 blur-2xl bg-white/40"
//         />
//         <motion.div
//           animate={{ x: [0, 15, 0] }}
//           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//           className="hidden md:block absolute bottom-10 right-16 w-28 h-28 rounded-full opacity-25 blur-3xl bg-white/30"
//         />
//       </div>
//     </section>
//   );
// }


"use client";
import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import Link from "next/link";

export default function Hero() {
  const { theme } = useTheme();

  return (
    <section
      className={`relative w-full py-24 ${
        theme === "dark"
          ? "bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white"
          : "bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          XYZ Innovations
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mt-4 text-lg md:text-xl max-w-3xl mx-auto"
        >
          Building beautiful, performant, and accessible web experiences — fast.
        </motion.p>

        {/* Buttons Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="#contact"
            className="inline-block px-6 py-3 rounded-full bg-white text-indigo-600 font-semibold shadow-lg hover:bg-gray-100 transition"
          >
            Get in touch
          </Link>

          {/* Admin Login Button */}
          <Link
            href="/admin/login"
            className="inline-block px-6 py-3 rounded-full bg-indigo-700 text-white font-semibold shadow-lg hover:bg-indigo-800 transition"
          >
            Admin Login
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
