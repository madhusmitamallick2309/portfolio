"use client";
import React from "react";
import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer
      className={`py-8 transition-colors duration-300 ${
        theme === "dark"
          ? "bg-gray-900 text-gray-300 border-t border-gray-700"
          : "bg-gray-100 text-gray-700 border-t border-gray-200"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-center md:text-left">
        <p>
          © {new Date().getFullYear()} <strong>XYZ Innovations</strong>. All
          rights reserved.
        </p>

        <div className="flex gap-4">
          <a
            href="#"
            className="hover:text-indigo-500 transition-colors"
            aria-label="Twitter"
          >
            Twitter
          </a>
          <a
            href="#"
            className="hover:text-indigo-500 transition-colors"
            aria-label="LinkedIn"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="hover:text-indigo-500 transition-colors"
            aria-label="GitHub"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
