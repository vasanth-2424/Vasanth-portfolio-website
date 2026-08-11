import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon, Menu, X, Terminal, Cpu } from "lucide-react";
import { usePortfolioStore } from "../lib/store";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const { data } = usePortfolioStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["#home", "#about", "#experience", "#showcase", "#contact"];
      const headerOffset = 100;
      const scrollPosition = window.scrollY + headerOffset;

      // Check if we're at the absolute bottom of the page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
        setActiveSection(sections[sections.length - 1]);
        return;
      }

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const el = document.querySelector(section);
        if (el) {
          const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= top - 10) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Showcase", href: "#showcase" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      setActiveSection(href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? "bg-[#0A0A0C]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/40 py-3"
            : "bg-white/80 backdrop-blur-xl border-b border-zinc-200/80 shadow-lg shadow-indigo-500/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Removed Logo Badge and name/role texts */}
        <div className="flex-1 md:flex-initial" />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-zinc-500/10 dark:bg-white/5 p-1 rounded-full border border-zinc-200/50 dark:border-white/10 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-white font-semibold"
                    : darkMode
                    ? "text-white/70 hover:text-white hover:bg-white/10"
                    : "text-zinc-600 hover:text-zinc-900 hover:bg-white shadow-sm hover:shadow"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-[#5850E5] rounded-full shadow-md shadow-[#5850E5]/30 -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Theme"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              darkMode
                ? "bg-white/10 text-amber-300 hover:bg-white/20"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors cursor-pointer ${
              darkMode ? "text-white hover:bg-white/10" : "text-zinc-800 hover:bg-zinc-100"
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`md:hidden px-6 pt-4 pb-6 border-b shadow-2xl ${
              darkMode ? "bg-[#0A0A0C] border-white/10" : "bg-white border-zinc-200"
            }`}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className={`text-left px-4 py-2.5 rounded-xl font-medium transition-colors ${
                      isActive
                        ? "bg-[#5850E5] text-white shadow-md shadow-[#5850E5]/30 font-semibold"
                        : darkMode
                        ? "text-white/80 hover:bg-white/10 hover:text-white"
                        : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
              <div className="pt-2 border-t border-zinc-200 dark:border-white/10 mt-2 flex justify-between items-center">
                <span className="text-xs text-zinc-500 dark:text-white/40 font-mono">Theme Mode</span>
                <button
                  onClick={() => {
                    setDarkMode(!darkMode);
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-1.5 rounded-lg bg-zinc-100 dark:bg-white/10 text-xs font-medium flex items-center gap-2"
                >
                  {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
