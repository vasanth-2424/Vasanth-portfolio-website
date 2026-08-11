import React from "react";
import { motion } from "motion/react";
import { Briefcase, GraduationCap, Calendar, MapPin, Sparkles, BookOpen, Award } from "lucide-react";
import { usePortfolioStore } from "../lib/store";

export function ExperienceTimeline({ darkMode }: { darkMode: boolean }) {
  const { data } = usePortfolioStore();
  const { experience = [], education = [] } = data || {};

  const getIcon = (type: string) => {
    switch (type) {
      case "School":
      case "SSLC":
      case "HSC":
        return <BookOpen className="w-5 h-5 text-[#5850E5]" />;
      case "College":
        return <GraduationCap className="w-5 h-5 text-[#5850E5]" />;
      case "Internship":
      default:
        return <Briefcase className="w-5 h-5 text-[#5850E5]" />;
    }
  };

  const combinedTimeline = [
    ...experience.map((exp) => ({
      id: exp.id,
      title: exp.role,
      organization: exp.organization,
      duration: exp.duration,
      location: exp.location,
      type: exp.type || "Internship",
      gradeText: exp.grade || null,
      skills: exp.skills || [],
      description: exp.description || [],
    })),
    ...education.map((edu) => {
      let gradeText = edu.grade || null;
      if (edu.cgpa !== undefined && edu.cgpa !== null) {
        gradeText = `CGPA: ${edu.cgpa} / 10.0`;
      } else if (edu.score !== undefined && edu.score !== null) {
        gradeText = `Score: ${edu.score}%`;
      }
      return {
        id: edu.id,
        title: edu.degree || edu.qualification || "",
        organization: edu.institution || edu.schoolName || edu.collegeName || "",
        duration: edu.duration || edu.year || "",
        location: edu.location || "",
        type: (edu.type as any) || (edu.degree?.includes("SSLC") || edu.degree?.includes("HSC") ? "School" : "College"),
        gradeText,
        skills: [],
        description: edu.description ? [edu.description] : [],
      };
    })
  ];

  const getTimelineItemRank = (item: any) => {
    const title = (item.title || "").toLowerCase();
    const type = (item.type || "").toLowerCase();
    
    if (type === "sslc" || title.includes("sslc") || title.includes("10th") || title.includes("secondary school")) {
      return 1;
    }
    if (type === "hsc" || title.includes("hsc") || title.includes("12th") || title.includes("higher secondary")) {
      return 2;
    }
    if (type === "college" || title.includes("bachelor") || title.includes("b.tech") || title.includes("b.e") || title.includes("college") || title.includes("university")) {
      return 3;
    }
    if (type === "internship" || title.includes("intern") || type === "experience") {
      return 4;
    }
    return 5;
  };

  const sortedTimeline = [...combinedTimeline].sort((a, b) => getTimelineItemRank(a) - getTimelineItemRank(b));

  return (
    <section id="experience" className={`py-24 relative overflow-hidden transition-colors ${darkMode ? "bg-[#0A0A0C]" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5850E5]/10 text-[#5850E5] font-mono text-xs font-semibold mb-4 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>QUALIFICATIONS</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-black tracking-tight font-mono ${darkMode ? "text-white" : "text-zinc-900"}`}>
            Education & <span className="text-[#5850E5]">Experience</span>
          </h2>
        </motion.div>
 
        {/* Vertical Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central Timeline Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 -translate-x-1/2 w-1 bg-gradient-to-b from-[#5850E5]/80 via-[#5850E5]/40 to-transparent rounded-full" />
 
          <div className="space-y-12 relative">
            {sortedTimeline.map((item, index) => {
              const isEven = index % 2 === 0;
              const gradeText = item.gradeText;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 w-9 h-9 rounded-full bg-white dark:bg-[#14141C] border-4 border-[#5850E5] shadow-lg shadow-[#5850E5]/30 flex items-center justify-center z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#5850E5]" />
                  </div>

                  {/* Spacer for empty half on Desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Card Content */}
                  <div
                    className={`w-full sm:w-1/2 pl-10 sm:pl-0 ${
                      isEven ? "sm:pr-12 sm:text-right" : "sm:pl-12 sm:text-left"
                    }`}
                  >
                    <div
                      className={`p-5 sm:p-8 rounded-[24px] border transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1.5 relative overflow-hidden group ${
                        darkMode
                          ? "bg-[#14141C]/90 border-white/10 hover:border-[#5850E5]/50"
                          : "bg-white border-zinc-200/80 hover:border-[#5850E5]"
                      }`}
                    >
                      {/* Top Bar with Type & Dates */}
                      <div
                        className={`flex flex-wrap items-center gap-2 sm:gap-3 mb-4 ${
                          isEven ? "sm:justify-end" : "sm:justify-start"
                        }`}
                      >
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5850E5]/15 text-[#5850E5] text-xs font-mono font-bold">
                          {getIcon(item.type)}
                          <span>{item.type}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-white/60">
                          <Calendar className="w-3.5 h-3.5 text-[#5850E5]" />
                          <span>{item.duration}</span>
                        </div>
                      </div>

                      {/* Role / Degree & Organization / Institution */}
                      <h3 className={`text-lg sm:text-xl font-bold tracking-tight mb-1 group-hover:text-[#5850E5] transition-colors break-words ${darkMode ? "text-white" : "text-zinc-900"}`}>
                        {item.title}
                      </h3>
                      <h4 className={`text-xs sm:text-sm font-semibold text-[#5850E5] mb-3 flex items-center gap-1.5 break-words ${
                        isEven ? "sm:justify-end" : "sm:justify-start"
                      }`}>
                        <span>{item.organization}</span>
                      </h4>

                      {/* Grade / Percentage / CGPA */}
                      {gradeText && (
                        <div
                          className={`flex items-center gap-1.5 text-xs font-mono font-semibold mb-2.5 ${
                            darkMode ? "text-white/80" : "text-zinc-700"
                          } ${
                            isEven ? "sm:justify-end" : "sm:justify-start"
                          }`}
                        >
                          <Award className="w-3.5 h-3.5 text-[#5850E5] shrink-0" />
                          <span>{gradeText}</span>
                        </div>
                      )}

                      {/* Location */}
                      <div
                        className={`flex items-center gap-1.5 text-xs font-mono text-zinc-400 dark:text-white/40 ${
                          item.skills && item.skills.length > 0 ? "mb-4" : ""
                        } ${
                          isEven ? "sm:justify-end" : "sm:justify-start"
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#5850E5]" />
                        <span>{item.location}</span>
                      </div>

                      {/* Skills Badges */}
                      {item.skills && item.skills.length > 0 && (
                        <div
                          className={`flex flex-wrap gap-1.5 pt-4 border-t border-zinc-100 dark:border-white/10 ${
                            isEven ? "sm:justify-end" : "sm:justify-start"
                          }`}
                        >
                          {item.skills.map((skill, i) => (
                            <span
                              key={i}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium ${
                                darkMode ? "bg-white/5 text-white/70 border border-white/5" : "bg-zinc-100 text-zinc-700 border border-zinc-200/50"
                              }`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
