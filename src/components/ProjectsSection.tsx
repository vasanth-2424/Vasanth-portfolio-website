import { motion, AnimatePresence } from "motion/react";
import { Github, Star } from "lucide-react";
import { usePortfolioStore } from "../lib/store";

export function ProjectsSection({ darkMode }: { darkMode: boolean }) {
  const { data } = usePortfolioStore();
  const { projects } = data;

  const filteredProjects = projects.filter((project) => {
    if (project.title?.toLowerCase().trim() === "explore architecture") return false;
    return true;
  });

  return (
    <div className="w-full">
      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={project.id}
              className={`group relative rounded-[28px] overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                darkMode
                  ? "bg-[#14141C]/90 border-white/10 hover:border-[#5850E5]/60 hover:shadow-2xl hover:shadow-[#5850E5]/10"
                  : "bg-white border-zinc-200/80 hover:border-[#5850E5] hover:shadow-2xl hover:shadow-indigo-500/10"
              }`}
            >
              {/* Image Banner */}
              {project.image && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#5850E5] to-blue-400 text-white text-[11px] font-mono font-bold uppercase tracking-wider shadow-lg">
                      <Star className="w-3 h-3 fill-white" />
                      <span>Featured</span>
                    </div>
                  )}
                </div>
              )}

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className={`text-xl font-bold tracking-tight mb-2 group-hover:text-[#5850E5] transition-colors line-clamp-1 ${darkMode ? "text-white" : "text-zinc-900"}`}>
                    {project.title}
                  </h3>
                  <p className={`text-xs sm:text-sm leading-relaxed line-clamp-3 ${project.githubUrl ? "mb-6" : ""} ${darkMode ? "text-white/60" : "text-zinc-600"}`}>
                    {project.description}
                  </p>
                </div>

                {/* Card Footer Actions */}
                {project.githubUrl && (
                  <div className={`pt-4 border-t flex items-center justify-end ${darkMode ? "border-white/10" : "border-zinc-100"}`}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-zinc-500/10 hover:bg-[#5850E5] hover:text-white transition-colors text-zinc-500 dark:text-white/70"
                      title="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
