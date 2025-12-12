// "use client";
// import React from "react";
// import { motion } from "framer-motion";
// import { useCMS } from "../context/CMSContext";
// import { useTheme } from "../context/ThemeContext";

// export default function Services() {
//   const { services } = useCMS();
//   const { theme } = useTheme();

//   return (
//     <section className="mt-12" id="services">
//       <div className="max-w-6xl mx-auto px-6">
//         <h2 className={`text-2xl font-semibold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>Our Services</h2>

//         <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {services.map((s:any) => (
//             <motion.div
//               key={s.id}
//               whileHover={{ y: -6, boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
//               initial={{ opacity: 0, y: 8 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: false, amount: 0.2 }}
//               transition={{ duration: 0.5 }}
//               className={`p-6 rounded-xl border ${
//                 theme === "dark"
//                   ? "bg-gray-800 border-gray-700 text-gray-100"
//                   : "bg-white border-gray-200 text-gray-800"
//               }`}
//             >
//               <div className="text-4xl">{s.icon}</div>
//               <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
//               <p className="mt-2 text-sm">{s.description}</p>
//             </motion.div>
//           ))}

//           {services.length === 0 && (
//             <div className={`col-span-full p-6 rounded-xl border ${theme === "dark" ? "bg-gray-800 border-gray-700 text-gray-400" : "bg-white border-gray-200 text-gray-500"}`}>
//               No services yet. Add via Admin → Services.
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";
import React from "react";
import { motion } from "framer-motion";
import { useCMS } from "../context/CMSContext";
import { useTheme } from "../context/ThemeContext";

export default function Services() {
  const { services } = useCMS();
  const { theme } = useTheme();

  return (
    <section id="services" className="py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2
          className={`text-3xl font-bold mb-10 ${
            theme === "dark" ? "text-white" : "text-gray-900"
          }`}
        >
          Our Services
        </h2>

        {services.length === 0 ? (
          <p
            className={`${
              theme === "dark" ? "text-gray-300" : "text-gray-600"
            }`}
          >
            No services yet. Add via Admin → Services.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((s) => (
              <motion.div
                key={s.id}
                whileHover={{
                  y: -6,
                  scale: 1.03,
                  boxShadow:
                    theme === "dark"
                      ? "0 8px 30px rgba(255,255,255,0.1)"
                      : "0 8px 30px rgba(0,0,0,0.12)",
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className={`rounded-2xl p-6 text-left border ${
                  theme === "dark"
                    ? "bg-gray-900 border-gray-700 hover:border-purple-400"
                    : "bg-white border-gray-200 hover:border-indigo-400"
                }`}
              >
                <div className="text-4xl mb-3">{s.icon}</div>
                <h3
                  className={`text-xl font-semibold mb-2 ${
                    theme === "dark" ? "text-white" : "text-gray-800"
                  }`}
                >
                  {s.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {s.description}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
