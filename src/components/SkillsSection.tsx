import React from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { usePortfolioStore } from "../lib/store";
import { Skill, SkillCategory } from "../types";

export function SkillsSection({ darkMode }: { darkMode: boolean }) {
  const { data } = usePortfolioStore();
  const { skills } = data;

  const categoriesOrder: SkillCategory[] = [
    "Programming Languages",
    "Frontend",
    "Backend",
    "AI & ML",
    "Database",
    "Developer Tools",
    "Cloud",
  ];

  const groupedSkills = categoriesOrder.reduce((acc, cat) => {
    const list = skills.filter((s) => s.category === cat);
    if (list.length > 0) {
      acc[cat] = list;
    }
    return acc;
  }, {} as Record<SkillCategory, Skill[]>);

  // Catch any remaining skills with other categories
  const otherSkills = skills.filter((s) => !categoriesOrder.includes(s.category));
  if (otherSkills.length > 0) {
    groupedSkills["Developer Tools"] = [...(groupedSkills["Developer Tools"] || []), ...otherSkills];
  }

  const getIcon = (iconName?: string) => {
    const IconComponent = iconName ? (Icons as any)[iconName] || Icons.Code2 : Icons.Code2;
    return <IconComponent className="w-4 h-4 text-[#5850E5]" />;
  };

  const getCategoryIcon = (cat: SkillCategory) => {
    switch (cat) {
      case "Programming Languages":
        return <Icons.FileCode className="w-6 h-6 text-[#5850E5]" />;
      case "Frontend":
        return <Icons.Layout className="w-6 h-6 text-[#5850E5]" />;
      case "Backend":
        return <Icons.Server className="w-6 h-6 text-[#5850E5]" />;
      case "AI & ML":
        return <Icons.Cpu className="w-6 h-6 text-[#5850E5]" />;
      case "Database":
        return <Icons.Database className="w-6 h-6 text-[#5850E5]" />;
      case "Cloud":
        return <Icons.Cloud className="w-6 h-6 text-[#5850E5]" />;
      default:
        return <Icons.Wrench className="w-6 h-6 text-[#5850E5]" />;
    }
  };

  const totalCategories = Object.keys(groupedSkills).length;

  return (
    <div className="w-full space-y-12">
      {/* Statistics Section Removed */}

      {/* Category Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(groupedSkills).map(([categoryName, categorySkills], index) => (
          <motion.div
            key={categoryName}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`p-7 rounded-3xl border transition-all duration-300 flex flex-col justify-between group ${
              darkMode
                ? "bg-[#14141C]/80 border-white/10 hover:border-[#5850E5]/50 hover:bg-[#1A1A24] hover:shadow-xl hover:shadow-[#5850E5]/5"
                : "bg-white border-zinc-200/80 hover:border-[#5850E5] hover:shadow-xl hover:shadow-indigo-500/10"
            }`}
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between pb-5 mb-5 border-b border-white/10 dark:border-white/10 border-zinc-100">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-2xl bg-[#5850E5]/10 text-[#5850E5] group-hover:scale-110 group-hover:bg-[#5850E5] group-hover:text-white transition-all duration-300">
                    {getCategoryIcon(categoryName as SkillCategory)}
                  </div>
                  <h3 className={`text-lg font-bold tracking-tight ${darkMode ? "text-white" : "text-zinc-900"}`}>
                    {categoryName}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[#5850E5]/10 text-[#5850E5] border border-[#5850E5]/20">
                  {categorySkills.length} {categorySkills.length === 1 ? "skill" : "skills"}
                </span>
              </div>

              {/* Skills Chips */}
              <div className="flex flex-wrap gap-2.5">
                {categorySkills.map((skill) => (
                  <div
                    key={skill.id}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                      darkMode
                        ? "bg-white/5 border-white/10 text-white/90 hover:bg-[#5850E5]/15 hover:border-[#5850E5]/40 hover:text-white"
                        : "bg-zinc-50 border-zinc-200/80 text-zinc-700 hover:bg-[#5850E5]/10 hover:border-[#5850E5]/40 hover:text-zinc-900"
                    }`}
                  >
                    {getIcon(skill.iconName)}
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Proficiency & Active Stack Removed */}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
