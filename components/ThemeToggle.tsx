"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check initial preference
    const isDark = 
      document.documentElement.getAttribute("data-theme") === "dark" || 
      (!document.documentElement.hasAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    
    setTheme(isDark ? "dark" : "light");
  }, []);

  if (!mounted) {
    return (
      <button 
        className="fixed top-8 right-8 z-50 p-4 rounded-full"
        style={{ backgroundColor: 'var(--border-color)', width: '52px', height: '52px' }}
        aria-label="Toggle theme placeholder"
      />
    );
  }

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <button 
      onClick={toggleTheme}
      className="fixed top-8 right-8 z-50 p-4 rounded-full"
      style={{ backgroundColor: 'var(--border-color)' }}
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === "light" ? (
          <motion.div
            key="sun"
            initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
            transition={{ duration: 0.2 }}
          >
            <Sun className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
            transition={{ duration: 0.2 }}
          >
            <Moon className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
