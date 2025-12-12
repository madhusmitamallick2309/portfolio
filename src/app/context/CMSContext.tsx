// "use client";
// import React, { createContext, useContext, useState, useEffect } from "react";

// type Service = {
//   id: number;
//   title: string;
//   description: string;
//   icon?: string;
// };

// type Message = {
//   id: number;
//   name: string;
//   email: string;
//   message: string;
//   date: string;
//   read?: boolean;
// };

// type CMSContextType = {
//   services: Service[];
//   messages: Message[];
//   addService: (s: Service) => void;
//   deleteService: (id: number) => void;
//   addMessage: (m: Message) => void;
//   markMessageRead: (id: number, read: boolean) => void;
// };

// const CMSContext = createContext<CMSContextType | undefined>(undefined);

// // 🧩 Default hardcoded services (8 professional ones)
// const defaultServices: Service[] = [
//   {
//     id: 1,
//     icon: "💡",
//     title: "UI/UX Design",
//     description:
//       "We craft intuitive and beautiful user interfaces for modern web apps.",
//   },
//   {
//     id: 2,
//     icon: "⚙️",
//     title: "Full Stack Development",
//     description:
//       "End-to-end web app development using modern frameworks and scalable APIs.",
//   },
//   {
//     id: 3,
//     icon: "🚀",
//     title: "Performance Optimization",
//     description:
//       "Speed up your website and improve SEO with our optimization services.",
//   },
//   {
//     id: 4,
//     icon: "☁️",
//     title: "Cloud Integration",
//     description:
//       "We deploy, manage, and optimize your apps on cloud platforms like AWS & Azure.",
//   },
//   {
//     id: 5,
//     icon: "🔒",
//     title: "Cybersecurity",
//     description:
//       "Protect your business with top-tier security audits and data protection strategies.",
//   },
//   {
//     id: 6,
//     icon: "📱",
//     title: "Mobile App Development",
//     description:
//       "Build responsive and high-performance mobile apps for iOS and Android.",
//   },
//   {
//     id: 7,
//     icon: "🧠",
//     title: "AI & Automation",
//     description:
//       "Leverage artificial intelligence and workflow automation to scale your operations.",
//   },
//   {
//     id: 8,
//     icon: "📊",
//     title: "Data Analytics",
//     description:
//       "Gain insights from your data with custom dashboards and reporting solutions.",
//   },
// ];

// export function CMSProvider({ children }: { children: React.ReactNode }) {
//   const [services, setServices] = useState<Service[]>([]);
//   const [messages, setMessages] = useState<Message[]>([]);

//   // 🧠 Load from LocalStorage OR fallback to defaults
//   useEffect(() => {
//     const storedServices = localStorage.getItem("services");
//     if (storedServices) {
//       setServices(JSON.parse(storedServices));
//     } else {
//       setServices(defaultServices);
//     }

//     const storedMessages = localStorage.getItem("messages");
//     if (storedMessages) {
//       setMessages(JSON.parse(storedMessages));
//     }
//   }, []);

//   // 💾 Save updates to LocalStorage
//   useEffect(() => {
//     localStorage.setItem("services", JSON.stringify(services));
//   }, [services]);

//   useEffect(() => {
//     localStorage.setItem("messages", JSON.stringify(messages));
//   }, [messages]);

//   const addService = (s: Service) => setServices((prev) => [...prev, s]);
//   const deleteService = (id: number) =>
//     setServices((prev) => prev.filter((s) => s.id !== id));

//   const addMessage = (m: Message) => setMessages((prev) => [...prev, m]);
//   const markMessageRead = (id: number, read: boolean) =>
//     setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read } : m)));

//   return (
//     <CMSContext.Provider
//       value={{
//         services,
//         messages,
//         addService,
//         deleteService,
//         addMessage,
//         markMessageRead,
//       }}
//     >
//       {children}
//     </CMSContext.Provider>
//   );
// }

// export function useCMS() {
//   const context = useContext(CMSContext);
//   if (!context) {
//     throw new Error("useCMS must be used within CMSProvider");
//   }
//   return context;
// }

"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

type Service = {
  id: number;
  title: string;
  description: string;
  icon?: string;
};

type Message = {
  id: number;
  name: string;
  email: string;
  message: string;
  date: string;
  read?: boolean;
};

type CMSContextType = {
  services: Service[];
  messages: Message[];
  addService: (s: Service) => void;
  deleteService: (id: number) => void;
  addMessage: (m: Message) => void;
  markMessageRead: (id: number, read: boolean) => void;
};

const CMSContext = createContext<CMSContextType | undefined>(undefined);

// 🧩 Default hardcoded services
const defaultServices: Service[] = [
  {
    id: 1,
    icon: "💡",
    title: "UI/UX Design",
    description:
      "We craft intuitive and beautiful user interfaces for modern web apps.",
  },
  {
    id: 2,
    icon: "⚙️",
    title: "Full Stack Development",
    description:
      "End-to-end web app development using modern frameworks and scalable APIs.",
  },
  {
    id: 3,
    icon: "🚀",
    title: "Performance Optimization",
    description:
      "Speed up your website and improve SEO with our optimization services.",
  },
  {
    id: 4,
    icon: "☁️",
    title: "Cloud Integration",
    description:
      "We deploy, manage, and optimize your apps on cloud platforms like AWS & Azure.",
  },
  {
    id: 5,
    icon: "🔒",
    title: "Cybersecurity",
    description:
      "Protect your business with top-tier security audits and data protection strategies.",
  },
  {
    id: 6,
    icon: "📱",
    title: "Mobile App Development",
    description:
      "Build responsive and high-performance mobile apps for iOS and Android.",
  },
  {
    id: 7,
    icon: "🧠",
    title: "AI & Automation",
    description:
      "Leverage artificial intelligence and workflow automation to scale your operations.",
  },
  {
    id: 8,
    icon: "📊",
    title: "Data Analytics",
    description:
      "Gain insights from your data with custom dashboards and reporting solutions.",
  },
];

// 🧠 Default hardcoded messages
const defaultMessages: Message[] = [
  {
    id: 1,
    name: "Asha Kumar",
    email: "asha.k@example.com",
    message:
      "Loved your portfolio website! Can you help design one for my startup?",
    date: new Date("2025-10-12T10:15:00").toISOString(),
    read: false,
  },
  {
    id: 2,
    name: "Rahul Sharma",
    email: "rahul.dev@example.com",
    message:
      "Interested in collaborating on a React + Node project. Let's connect.",
    date: new Date("2025-10-15T13:42:00").toISOString(),
    read: true,
  },
  {
    id: 3,
    name: "Priya Mehta",
    email: "priya.m@example.com",
    message:
      "I loved your UI/UX design examples! Are you available for freelance work?",
    date: new Date("2025-10-21T09:30:00").toISOString(),
    read: false,
  },
  {
    id: 4,
    name: "Ankit Verma",
    email: "ankit.verma@example.com",
    message:
      "Looking for a web developer to build a small e-commerce site.",
    date: new Date("2025-10-26T17:00:00").toISOString(),
    read: true,
  },
  {
    id: 5,
    name: "Sneha Patel",
    email: "sneha.patel@example.com",
    message:
      "Can you optimize my website speed? It’s loading really slow.",
    date: new Date("2025-10-30T20:25:00").toISOString(),
    read: false,
  },
];

export function CMSProvider({ children }: { children: React.ReactNode }) {
  const [services, setServices] = useState<Service[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);

  // Load from LocalStorage or default
  useEffect(() => {
    const storedServices = localStorage.getItem("services");
    const storedMessages = localStorage.getItem("messages");

    setServices(storedServices ? JSON.parse(storedServices) : defaultServices);
    setMessages(storedMessages ? JSON.parse(storedMessages) : defaultMessages);
  }, []);

  // Persist to LocalStorage
  useEffect(() => {
    localStorage.setItem("services", JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

  const addService = (s: Service) => setServices((prev) => [...prev, s]);
  const deleteService = (id: number) =>
    setServices((prev) => prev.filter((s) => s.id !== id));

  const addMessage = (m: Message) => setMessages((prev) => [...prev, m]);
  const markMessageRead = (id: number, read: boolean) =>
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, read } : m))
    );

  return (
    <CMSContext.Provider
      value={{
        services,
        messages,
        addService,
        deleteService,
        addMessage,
        markMessageRead,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
}

export function useCMS() {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error("useCMS must be used within CMSProvider");
  }
  return context;
}

