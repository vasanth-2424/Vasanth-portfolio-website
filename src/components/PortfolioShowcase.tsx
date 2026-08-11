import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Layers, Folder, Laptop, Trophy, ArrowLeft, ChevronRight, Sparkles } from "lucide-react";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsSection } from "./SkillsSection";
import { CertificatesSection } from "./CertificatesSection";
import { usePortfolioStore } from "../lib/store";

export function PortfolioShowcase({ darkMode }: { darkMode: boolean }) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "projects" | "skills" | "certifications">("dashboard");
  const { data } = usePortfolioStore();

  const smoothScrollToShowcase = () => {
    const element = document.querySelector("#showcase");
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleSelectTab = (tab: "projects" | "skills" | "certifications") => {
    setActiveTab(tab);
    setTimeout(smoothScrollToShowcase, 50);
  };

  const handleBackToDashboard = () => {
    setActiveTab("dashboard");
    setTimeout(smoothScrollToShowcase, 50);
  };

  const dashboardCards = [
    {
      id: "projects" as const,
      title: "Projects",
      subtitle: `${data.projects.length} Featured Applications`,
      description: "",
      icon: Folder,
      color: "from-blue-500/20 via-blue-500/10 to-indigo-500/20 text-blue-400 border-blue-500/30",
      accent: "#3B82F6",
      badge: "📁 Case Studies",
    },
    {
      id: "skills" as const,
      title: "Skills",
      subtitle: `${data.skills.length} Technical Competencies`,
      description: "",
      icon: Laptop,
      color: "from-indigo-500/20 via-blue-500/10 to-rose-500/20 text-[#5850E5] border-[#5850E5]/30",
      accent: "#5850E5",
      badge: "💻 Tech Stack",
    },
    {
      id: "certifications" as const,
      title: "Certifications",
      subtitle: `${data.certificates.length} Certifications`,
      description: "",
      icon: Trophy,
      color: "from-amber-500/20 via-orange-500/10 to-yellow-500/20 text-amber-400 border-amber-500/30",
      accent: "#F59E0B",
      badge: "🏆 Honors & Awards",
    },
  ];

  return (
    <section id="showcase" className={`py-24 relative transition-colors duration-500 min-h-[700px] ${darkMode ? "bg-[#0A0A0C]" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5850E5]/10 text-[#5850E5] font-mono text-xs font-semibold mb-4 uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>EXCELLENCE IN EXECUTION</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-black tracking-tight mb-4 font-mono ${darkMode ? "text-white" : "text-zinc-900"}`}>
            Portfolio <span className="text-[#5850E5]">Showcase</span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${darkMode ? "text-white/60" : "text-zinc-600"}`}>
            Interactive dashboard exploring engineering qualifications, technical skill sets, and production-ready deployments.
          </p>
        </div>

        {/* Dynamic Showcase Area */}
        <AnimatePresence mode="wait">
          {activeTab === "dashboard" ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {dashboardCards.map((card, idx) => {
                const IconComp = card.icon;
                return (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => handleSelectTab(card.id)}
                    className={`group cursor-pointer p-8 rounded-[32px] border transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br ${
                      darkMode
                        ? "bg-[#14141C]/90 border-white/10 hover:border-[#5850E5]"
                        : "bg-white border-zinc-200/80 hover:border-[#5850E5]"
                    }`}
                  >
                    <div>
                      {/* Top Badge & Icon */}
                      <div className="flex items-center justify-between mb-8">
                        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/10 dark:bg-white/5 border border-white/10 text-white/80 dark:text-white">
                          {card.badge}
                        </span>
                        <div className={`p-4 rounded-2xl bg-gradient-to-br border ${card.color}`}>
                          <IconComp className="w-7 h-7" />
                        </div>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className={`text-2xl font-black tracking-tight mb-2 group-hover:text-[#5850E5] transition-colors ${darkMode ? "text-white" : "text-zinc-900"}`}>
                        {card.title}
                      </h3>
                      <p className="text-xs font-mono font-bold text-[#5850E5] uppercase tracking-wider mb-4">
                        {card.subtitle}
                      </p>
                      {card.description && (
                        <p className={`text-sm leading-relaxed mb-8 ${darkMode ? "text-white/70" : "text-zinc-600"}`}>
                          {card.description}
                        </p>
                      )}
                    </div>

                    {/* Action Button Footer */}
                    <div className="pt-6 border-t border-zinc-100 dark:border-white/10 flex items-center justify-between mt-auto">
                      <span className={`text-xs font-mono font-semibold ${darkMode ? "text-white/50 group-hover:text-white" : "text-zinc-500 group-hover:text-zinc-900"} transition-colors`}>
                        Click to explore
                      </span>
                      <div className="w-10 h-10 rounded-full bg-[#5850E5]/10 group-hover:bg-[#5850E5] text-[#5850E5] group-hover:text-white transition-all flex items-center justify-center shadow-sm">
                        <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Back Navigation Bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-zinc-500/5 dark:bg-white/5 p-4 rounded-2xl border border-zinc-200/50 dark:border-white/10 backdrop-blur-md">
                <button
                  onClick={handleBackToDashboard}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#5850E5] hover:bg-[#4F46E5] text-white font-medium text-sm transition-all shadow-lg shadow-[#5850E5]/30 cursor-pointer w-full sm:w-auto"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Showcase Dashboard</span>
                </button>

                <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-white/60">
                  <span>Showcase</span>
                  <span>/</span>
                  <span className="text-[#5850E5] font-bold uppercase">
                    {activeTab === "projects" && "Projects"}
                    {activeTab === "skills" && "Skills"}
                    {activeTab === "certifications" && "Certifications"}
                  </span>
                </div>
              </div>

              {/* Render Selected View */}
              <div className="pt-4">
                {activeTab === "projects" && <ProjectsSection darkMode={darkMode} />}
                {activeTab === "skills" && <SkillsSection darkMode={darkMode} />}
                {activeTab === "certifications" && <CertificatesSection darkMode={darkMode} />}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
