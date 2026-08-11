import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { PortfolioShowcase } from "./components/PortfolioShowcase";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { usePortfolioStore } from "./lib/store";
import { LoadingScreen } from "./components/LoadingScreen";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize store and subscribe to event bus for real-time reactivity
  const store = usePortfolioStore();
  const darkMode = store.data.settings.darkMode ?? true;

  const setDarkMode = (val: boolean) => {
    store.updateSettings({ darkMode: val });
  };

  useEffect(() => {
    // Sync dark mode class with HTML document element
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Safety fallback: ensure loading screen never hangs indefinitely
  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(safetyTimer);
  }, []);

  return (
    <div className={`min-h-screen w-full overflow-x-hidden relative transition-colors duration-500 font-sans selection:bg-[#5850E5] selection:text-white ${
      darkMode ? "bg-[#0A0A0C] text-white" : "bg-white text-zinc-900"
    }`}>
      {/* Initial Loading Screen */}
      <LoadingScreen darkMode={darkMode} onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Glassmorphic Navigation Bar */}
          <Navbar
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          {/* 4. Hero Section with 3D Interactive Terminal Workspace */}
          <main className="w-full overflow-x-hidden">
            <Hero darkMode={darkMode} />

            {/* 5. Biography & Count-up Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <About darkMode={darkMode} />
            </motion.div>

            {/* 6. Alternating Interactive Experience & Education Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <ExperienceTimeline darkMode={darkMode} />
            </motion.div>

            {/* 7. Unified Showcase Suite (Projects, Skills, Certifications) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <PortfolioShowcase darkMode={darkMode} />
            </motion.div>

            {/* 8. Contact Section with EmailJS Simulation & Confetti */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <ContactSection darkMode={darkMode} />
            </motion.div>

            {/* 9. Footer */}
            <Footer darkMode={darkMode} />
          </main>
        </motion.div>
      )}
    </div>
  );
}

