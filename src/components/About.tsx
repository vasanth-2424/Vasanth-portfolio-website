import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Award, Code, Sparkles, Zap } from "lucide-react";
import { usePortfolioStore } from "../lib/store";
import vasanthPhoto from "../assets/images/vasanth.jpg";

export function About({ darkMode }: { darkMode: boolean }) {
  const { data } = usePortfolioStore();
  const { profile } = data;
  const [animatedStats, setAnimatedStats] = useState({ projects: 0, years: 0, certs: 0 });

  useEffect(() => {
    // Animate stats when mounted
    const targetProjects = typeof profile.stats?.projectsCompleted === "number" ? profile.stats.projectsCompleted : 18;
    const targetYears = typeof profile.stats?.yearsLearning === "number" ? profile.stats.yearsLearning : 3;
    const targetCerts = typeof profile.stats?.certificatesCount === "number" ? profile.stats.certificatesCount : 14;

    let step = 0;
    const maxSteps = 30;
    const interval = setInterval(() => {
      if (step < maxSteps) {
        step++;
        setAnimatedStats({
          projects: Math.round((targetProjects / maxSteps) * step),
          years: Math.round((targetYears / maxSteps) * step),
          certs: Math.round((targetCerts / maxSteps) * step),
        });
      } else {
        clearInterval(interval);
        setAnimatedStats({
          projects: targetProjects,
          years: targetYears,
          certs: targetCerts,
        });
      }
    }, 40);

    return () => clearInterval(interval);
  }, [profile.stats?.projectsCompleted, profile.stats?.yearsLearning, profile.stats?.certificatesCount]);

  const statCards = [
    { label: "Projects Completed", val: `${animatedStats.projects}+`, icon: Code, color: "from-blue-500/20 to-indigo-500/20 text-blue-500" },
    { label: "Years Learning", val: `${animatedStats.years}+`, icon: Zap, color: "from-amber-500/20 to-orange-500/20 text-amber-500" },
    { label: "Certificates", val: `${animatedStats.certs}+`, icon: Award, color: "from-indigo-500/20 to-blue-500/20 text-indigo-500" },
  ];

  return (
    <section id="about" className={`py-24 relative transition-colors ${darkMode ? "bg-[#0E0E14]/80" : "bg-slate-50"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5850E5]/10 text-[#5850E5] font-mono text-xs font-semibold mb-4 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ABOUT</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-black tracking-tight mb-4 font-mono ${darkMode ? "text-white" : "text-zinc-900"}`}>
            About <span className="text-[#5850E5]">Me</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT SIDE: Circular Profile Image with Rotating Gradient Border & Soft Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center items-center relative py-6"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-64 h-64 min-[380px]:w-72 min-[380px]:h-72 sm:w-80 sm:h-80 flex items-center justify-center"
            >
              {/* Soft indigo Glow */}
              <div className="absolute inset-0 bg-[#5850E5]/30 rounded-full blur-2xl transform scale-110 pointer-events-none" />

              {/* Rotating Gradient Border Container */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#5850E5] via-indigo-500 to-blue-400 p-1 shadow-xl opacity-80"
              />

              {/* Inner Circular Frame */}
              <div className={`relative w-[calc(100%-8px)] h-[calc(100%-8px)] rounded-full overflow-hidden border-4 ${darkMode ? "bg-[#14141C] border-[#0A0A0C]" : "bg-white border-white"} shadow-2xl z-10`}>
                <img
                  src={vasanthPhoto}
                  alt={profile.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  onError={(e) => { (e.target as HTMLImageElement).src = profile.photoUrl; }}
                />
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE: Bio & Statistics Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h3 className={`text-2xl sm:text-3xl font-bold tracking-tight mb-6 ${darkMode ? "text-white" : "text-zinc-900"}`}>
              {profile.name || "VASANTH"}
            </h3>
            <p className={`text-base sm:text-lg leading-relaxed mb-10 ${darkMode ? "text-white/70" : "text-zinc-600"}`}>
              {profile.bio}
            </p>

            {/* Statistics Grid with Count-up */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {statCards.map((st, i) => {
                const IconC = st.icon;
                return (
                  <motion.div
                    key={st.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`p-5 rounded-2xl border text-center relative overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                      darkMode
                        ? "bg-[#14141C]/80 border-white/10 hover:border-[#5850E5]/50"
                        : "bg-white border-zinc-200 shadow-sm hover:shadow-md hover:border-[#5850E5]"
                    }`}
                  >
                    <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${st.color} flex items-center justify-center`}>
                      <IconC className="w-6 h-6" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-[#5850E5] mb-1">
                      {st.val}
                    </div>
                    <div className={`text-xs font-medium leading-tight ${darkMode ? "text-white/60" : "text-zinc-500"}`}>
                      {st.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
