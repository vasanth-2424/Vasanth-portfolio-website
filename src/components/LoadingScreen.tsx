import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function LoadingScreen({ darkMode, onComplete }: { darkMode: boolean; onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Prevent scrolling while loading screen is active
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    // Keep "Vasanth Portfolio" visible for ~1.3s before fading out
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1300);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleExitComplete = () => {
    document.body.style.overflow = "auto";
    onComplete();
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {isVisible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className={`fixed inset-0 z-[9999] flex items-center justify-center p-4 ${
            darkMode ? "bg-[#0A0A0C]" : "bg-white"
          }`}
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className={`text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-center ${
              darkMode ? "text-white" : "text-zinc-900"
            }`}
            style={{ fontFamily: 'var(--font-display), "Sora", sans-serif' }}
          >
            Vasanth Portfolio
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
}



