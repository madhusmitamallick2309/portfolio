// "use client";
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useCMS } from "../context/CMSContext";
// import { useTheme } from "../context/ThemeContext";
// import { Menu, X } from "lucide-react";

// export default function AdminDashboard() {
//   const { services, addService, deleteService, messages, markMessageRead } = useCMS();
//   const { theme, toggleTheme } = useTheme();
//   const [showAddForm, setShowAddForm] = useState(false);
//   const [newService, setNewService] = useState({ title: "", description: "", icon: "" });
//   const [collapsed, setCollapsed] = useState(false);
//   const [activeSection, setActiveSection] = useState<"services" | "messages">("services"); // 👈 toggle state

//   const handleAddService = () => {
//     if (!newService.title.trim()) return alert("Please enter service title!");
//     addService({ ...newService, id: Date.now() });
//     setNewService({ title: "", description: "", icon: "" });
//     setShowAddForm(false);
//   };

//   return (
//     <div
//       className={`min-h-screen transition-colors duration-300 ${
//         theme === "dark" ? "bg-gray-950 text-gray-100" : "bg-gray-50 text-gray-900"
//       } flex`}
//     >
//       {/* Sidebar */}
//       <motion.aside
//         animate={{ width: collapsed ? 80 : 260 }}
//         transition={{ duration: 0.3, ease: "easeInOut" }}
//         className={`relative border-r ${
//           theme === "dark" ? "border-gray-800 bg-gray-900" : "border-gray-200 bg-white"
//         } flex flex-col justify-between`}
//       >
//         <div className="p-4">
//           <div className="flex items-center justify-between mb-8">
//             {!collapsed && <h2 className="text-2xl font-bold text-indigo-500">XYZ Admin</h2>}
//             <button
//               onClick={() => setCollapsed(!collapsed)}
//               className="p-2 rounded hover:bg-gray-700 transition"
//             >
//               {collapsed ? <Menu size={20} /> : <X size={20} />}
//             </button>
//           </div>

//           {/* Nav Links */}
//           <nav className="space-y-4">
//             <button
//               onClick={() => setActiveSection("services")}
//               className={`flex items-center gap-3 w-full text-left px-2 py-2 rounded-lg transition ${
//                 activeSection === "services"
//                   ? "bg-indigo-600 text-white"
//                   : "hover:text-indigo-400"
//               }`}
//             >
//               🧩 {!collapsed && "Services"}
//             </button>

//             <button
//               onClick={() => setActiveSection("messages")}
//               className={`flex items-center gap-3 w-full text-left px-2 py-2 rounded-lg transition ${
//                 activeSection === "messages"
//                   ? "bg-indigo-600 text-white"
//                   : "hover:text-indigo-400"
//               }`}
//             >
//               💬 {!collapsed && "Messages"}
//             </button>
//           </nav>
//         </div>

//         {/* Theme Button */}
//         <div className="p-4">
//           <button
//             onClick={toggleTheme}
//             className={`w-full px-4 py-2 rounded-lg text-sm font-medium ${
//               theme === "dark"
//                 ? "bg-indigo-600 text-white hover:bg-indigo-700"
//                 : "bg-indigo-500 text-white hover:bg-indigo-600"
//             }`}
//           >
//             {collapsed ? (theme === "dark" ? "☀️" : "🌙") : theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
//           </button>
//         </div>
//       </motion.aside>

//       {/* Main Content */}
//       <main className="flex-1 p-10 overflow-y-auto">
//         <motion.h1
//           initial={{ y: -10, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           className="text-4xl font-bold text-indigo-500 mb-10"
//         >
//           Admin Dashboard
//         </motion.h1>

//         {/* Animated Page Switch */}
//         <AnimatePresence mode="wait">
//           {activeSection === "services" && (
//             <motion.section
//               key="services"
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               transition={{ duration: 0.4 }}
//             >
//               {/* SERVICES SECTION */}
//               <div className="flex justify-between items-center mb-6">
//                 <h2 className="text-2xl font-semibold">Services</h2>
//                 <button
//                   onClick={() => setShowAddForm(true)}
//                   className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
//                 >
//                   + Add Service
//                 </button>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {services.length === 0 ? (
//                   <p className="text-gray-500 italic">No services yet.</p>
//                 ) : (
//                   services.map((s: any) => (
//                     <motion.div
//                       key={s.id}
//                       initial={{ opacity: 0, y: 8 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ duration: 0.4 }}
//                       className={`p-5 rounded-xl shadow-md border ${
//                         theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
//                       }`}
//                     >
//                       <div className="flex justify-between items-start">
//                         <div>
//                           <h3 className="text-lg font-semibold text-indigo-400">
//                             {s.icon} {s.title}
//                           </h3>
//                           <p className="text-sm mt-2">{s.description}</p>
//                         </div>
//                         <button
//                           onClick={() => deleteService(s.id)}
//                           className="text-red-400 hover:text-red-300 text-sm"
//                         >
//                           ✖
//                         </button>
//                       </div>
//                     </motion.div>
//                   ))
//                 )}
//               </div>
//             </motion.section>
//           )}

//           {activeSection === "messages" && (
//             <motion.section
//               key="messages"
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               transition={{ duration: 0.4 }}
//             >
//               {/* MESSAGES SECTION */}
//               <h2 className="text-2xl font-semibold mb-6">Messages</h2>
//               {messages.length === 0 ? (
//   <p className="text-gray-500 italic">No messages yet.</p>
// ) : (
//   <div className="space-y-4">
//     {messages.map((m: any) => (
//       <motion.div
//         key={m.id || `${m.email}-${m.date}`} // ✅ ensures key is unique
//         initial={{ opacity: 0, y: 8 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.4 }}
//         className={`p-4 rounded-xl border ${
//           theme === "dark"
//             ? "bg-gray-800 border-gray-700 text-gray-100"
//             : "bg-white border-gray-200 text-gray-800"
//         }`}
//       >
//         <div className="flex justify-between items-start">
//           <div>
//             <h4 className="font-semibold text-indigo-400">
//               {m.name}{" "}
//               <span className="text-xs text-gray-400">({m.email})</span>
//             </h4>
//             <p className="mt-2 text-sm">{m.message}</p>
//             <p className="text-xs text-gray-500 mt-1">
//               {new Date(m.date).toLocaleString()}
//             </p>
//           </div>

//           <label className="flex items-center gap-2 text-sm">
//             <input
//               type="checkbox"
//               checked={!!m.read}
//               onChange={(e) => markMessageRead(m.id, e.target.checked)}
//             />
//             <span>Read</span>
//           </label>
//         </div>
//       </motion.div>
//     ))}
//   </div>
// )}

//             </motion.section>
//           )}
//         </AnimatePresence>
//       </main>

//       {/* ADD SERVICE MODAL */}
//       <AnimatePresence>
//         {showAddForm && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
//           >
//             <motion.div
//               initial={{ scale: 0.9 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.9 }}
//               className={`p-8 rounded-2xl shadow-xl w-96 ${
//                 theme === "dark" ? "bg-gray-900 text-white" : "bg-white"
//               }`}
//             >
//               <h3 className="text-xl font-semibold mb-4">Add New Service</h3>
//               <input
//                 type="text"
//                 placeholder="Icon (optional)"
//                 className="w-full mb-3 px-3 py-2 border rounded"
//                 value={newService.icon}
//                 onChange={(e) => setNewService({ ...newService, icon: e.target.value })}
//               />
//               <input
//                 type="text"
//                 placeholder="Title"
//                 className="w-full mb-3 px-3 py-2 border rounded"
//                 value={newService.title}
//                 onChange={(e) => setNewService({ ...newService, title: e.target.value })}
//               />
//               <textarea
//                 placeholder="Description"
//                 className="w-full mb-4 px-3 py-2 border rounded"
//                 value={newService.description}
//                 onChange={(e) => setNewService({ ...newService, description: e.target.value })}
//               />
//               <div className="flex justify-end gap-3">
//                 <button
//                   onClick={() => setShowAddForm(false)}
//                   className="px-4 py-2 rounded-lg bg-gray-500 text-white hover:bg-gray-600"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleAddService}
//                   className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
//                 >
//                   Save
//                 </button>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useCMS } from "../context/CMSContext";
import { useTheme } from "../context/ThemeContext";
import { Menu, X } from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const { services, addService, deleteService, messages, markMessageRead } = useCMS();
  const { theme, toggleTheme } = useTheme();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newService, setNewService] = useState({ title: "", description: "", icon: "" });
  const [collapsed, setCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState<"services" | "messages">("services");

  // ✅ LOGIN PROTECTION
  useEffect(() => {
    const loggedIn = localStorage.getItem("isAdminLoggedIn");
    if (loggedIn !== "true") {
      router.push("/admin/login");
    }
  }, []);

  const handleAddService = () => {
    if (!newService.title.trim()) return alert("Please enter service title!");
    addService({ ...newService, id: Date.now() });
    setNewService({ title: "", description: "", icon: "" });
    setShowAddForm(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    router.push("/admin/login");
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-950 text-gray-100" : "bg-gray-50 text-gray-900"
      } flex`}
    >
      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 80 : 260 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`relative border-r ${
          theme === "dark" ? "border-gray-800 bg-gray-900" : "border-gray-200 bg-white"
        } flex flex-col justify-between`}
      >
        <div className="p-4">
          <div className="flex items-center justify-between mb-8">
            {!collapsed && <h2 className="text-2xl font-bold text-indigo-500">XYZ Admin</h2>}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 rounded hover:bg-gray-700 transition"
            >
              {collapsed ? <Menu size={20} /> : <X size={20} />}
            </button>
          </div>

          {/* Nav Links */}
          <nav className="space-y-4">
            <button
              onClick={() => setActiveSection("services")}
              className={`flex items-center gap-3 w-full text-left px-2 py-2 rounded-lg transition ${
                activeSection === "services"
                  ? "bg-indigo-600 text-white"
                  : "hover:text-indigo-400"
              }`}
            >
              🧩 {!collapsed && "Services"}
            </button>

            <button
              onClick={() => setActiveSection("messages")}
              className={`flex items-center gap-3 w-full text-left px-2 py-2 rounded-lg transition ${
                activeSection === "messages"
                  ? "bg-indigo-600 text-white"
                  : "hover:text-indigo-400"
              }`}
            >
              💬 {!collapsed && "Messages"}
            </button>
          </nav>
        </div>

        {/* Sidebar Bottom */}
        <div className="p-4 space-y-3">
          {/* Logout */}
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition text-sm"
          >
            {collapsed ? "🚪" : "Logout"}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`w-full px-4 py-2 rounded-lg text-sm font-medium ${
              theme === "dark"
                ? "bg-indigo-600 text-white hover:bg-indigo-700"
                : "bg-indigo-500 text-white hover:bg-indigo-600"
            }`}
          >
            {collapsed
              ? theme === "dark"
                ? "☀️"
                : "🌙"
              : theme === "dark"
              ? "☀️ Light Mode"
              : "🌙 Dark Mode"}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <motion.h1
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl font-bold text-indigo-500 mb-10"
        >
          Admin Dashboard
        </motion.h1>

        {/* Animated Page Switch */}
        <AnimatePresence mode="wait">
          {activeSection === "services" && (
            <motion.section
              key="services"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              {/* SERVICES SECTION */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold">Services</h2>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
                >
                  + Add Service
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.length === 0 ? (
                  <p className="text-gray-500 italic">No services yet.</p>
                ) : (
                  services.map((s: any) => (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className={`p-5 rounded-xl shadow-md border ${
                        theme === "dark"
                          ? "bg-gray-800 border-gray-700"
                          : "bg-white border-gray-200"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-semibold text-indigo-400">
                            {s.icon} {s.title}
                          </h3>
                          <p className="text-sm mt-2">{s.description}</p>
                        </div>
                        <button
                          onClick={() => deleteService(s.id)}
                          className="text-red-400 hover:text-red-300 text-sm"
                        >
                          ✖
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.section>
          )}

          {activeSection === "messages" && (
            <motion.section
              key="messages"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-semibold mb-6">Messages</h2>
              {messages.length === 0 ? (
                <p className="text-gray-500 italic">No messages yet.</p>
              ) : (
                <div className="space-y-4">
                  {messages.map((m: any) => (
                    <motion.div
                      key={m.id || `${m.email}-${m.date}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className={`p-4 rounded-xl border ${
                        theme === "dark"
                          ? "bg-gray-800 border-gray-700 text-gray-100"
                          : "bg-white border-gray-200 text-gray-800"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-indigo-400">
                            {m.name}{" "}
                            <span className="text-xs text-gray-400">({m.email})</span>
                          </h4>
                          <p className="mt-2 text-sm">{m.message}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(m.date).toLocaleString()}
                          </p>
                        </div>

                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={!!m.read}
                            onChange={(e) => markMessageRead(m.id, e.target.checked)}
                          />
                          <span>Read</span>
                        </label>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* ADD SERVICE MODAL */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className={`p-8 rounded-2xl shadow-xl w-96 ${
                theme === "dark" ? "bg-gray-900 text-white" : "bg-white"
              }`}
            >
              <h3 className="text-xl font-semibold mb-4">Add New Service</h3>
              <input
                type="text"
                placeholder="Icon (optional)"
                className="w-full mb-3 px-3 py-2 border rounded"
                value={newService.icon}
                onChange={(e) => setNewService({ ...newService, icon: e.target.value })}
              />
              <input
                type="text"
                placeholder="Title"
                className="w-full mb-3 px-3 py-2 border rounded"
                value={newService.title}
                onChange={(e) => setNewService({ ...newService, title: e.target.value })}
              />
              <textarea
                placeholder="Description"
                className="w-full mb-4 px-3 py-2 border rounded"
                value={newService.description}
                onChange={(e) => setNewService({ ...newService, description: e.target.value })}
              />
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 rounded-lg bg-gray-500 text-white hover:bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddService}
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

