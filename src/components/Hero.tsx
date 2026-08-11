import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { FileText, ArrowRight, Github, Linkedin, Instagram, Mail, Play } from "lucide-react";
import { usePortfolioStore } from "../lib/store";
import portfolioIllustration from "../assets/images/hero_laptop_illustration.png";

export function Hero({ darkMode }: { darkMode: boolean }) {
  const { data } = usePortfolioStore();
  const { profile } = data;

  const [line1Text, setLine1Text] = useState("");
  const [line2Text, setLine2Text] = useState("");
  const [isLine1Done, setIsLine1Done] = useState(false);

  const fullLine1 = "Hello I'm";
  const fullLine2 = profile.name || "VASANTH";

  useEffect(() => {
    let timer: NodeJS.Timeout;
    let cycleTimer: NodeJS.Timeout;

    const startTyping = () => {
      let index = 0;
      setLine1Text("");
      setLine2Text("");
      setIsLine1Done(false);

      const typeLine1 = () => {
        if (index <= fullLine1.length) {
          setLine1Text(fullLine1.slice(0, index));
          index++;
          timer = setTimeout(typeLine1, 75);
        } else {
          setIsLine1Done(true);
          index = 0;
          typeLine2();
        }
      };

      const typeLine2 = () => {
        if (index <= fullLine2.length) {
          setLine2Text(fullLine2.slice(0, index));
          index++;
          timer = setTimeout(typeLine2, 75);
        }
      };

      typeLine1();
    };

    startTyping();

    cycleTimer = setInterval(() => {
      clearTimeout(timer);
      startTyping();
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(cycleTimer);
    };
  }, [fullLine1, fullLine2]);

  const scrollToShowcase = () => {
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

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background Subtle Grid / Gradient */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className={`absolute inset-0 ${darkMode ? "bg-[linear-gradient(to_right,#1f1f23_1px,transparent_1px),linear-gradient(to_bottom,#1f1f23_1px,transparent_1px)]" : "bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)]"} bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE: Typography & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col items-start text-left relative z-30"
          >


            {/* Huge Name */}
            <h1 className={`text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-4 font-display leading-none min-h-[2.1em] ${darkMode ? "text-white" : "text-zinc-900"}`}>
              <span className="block">
                <span>{line1Text || "\u200B"}</span>
                {!isLine1Done && (
                  <span className="inline-block text-[#5850E5] ml-1 animate-pulse font-normal">|</span>
                )}
              </span>
              <span className="block mt-2">
                <span>{line2Text || "\u200B"}</span>
                {isLine1Done && (
                  <span className="inline-block text-[#5850E5] ml-1 animate-pulse font-normal">|</span>
                )}
              </span>
            </h1>

            {/* Role Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-8 font-semibold text-sm sm:text-lg">
              <span
                className="px-3.5 py-1 rounded-xl text-white shadow-md shadow-[#615FFF]/20"
                style={{ backgroundColor: '#615FFF' }}
              >
                {profile.role}
              </span>
              <span
                className="px-3.5 py-1 rounded-xl text-white shadow-md shadow-[#615FFF]/20"
                style={{ backgroundColor: '#615FFF' }}
              >
                {profile.subRole}
              </span>
            </div>

            {/* Short Bio */}
            {profile.shortBio && (
              <p className={`text-base sm:text-lg mb-8 max-w-xl leading-relaxed ${darkMode ? "text-white/70" : "text-zinc-600"}`}>
                {profile.shortBio}
              </p>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#5850E5] text-white font-semibold text-base shadow-xl shadow-[#5850E5]/30 hover:bg-[#4F46E5] hover:shadow-2xl hover:shadow-[#5850E5]/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer w-full sm:w-auto text-center"
              >
                <FileText className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
                <span>View Resume</span>
              </a>

              <button
                onClick={scrollToShowcase}
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl font-semibold text-base border border-transparent transition-all duration-300 hover:-translate-y-1 cursor-pointer w-full sm:w-auto text-center shadow-lg shadow-[#615FFF]/20"
                style={{ backgroundColor: '#615FFF', color: '#fffefe' }}
              >
                <span>View Projects</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <span className={`text-xs uppercase tracking-widest font-mono mr-2 ${darkMode ? "text-white/40" : "text-zinc-400"}`}>
                Connect:
              </span>
              {[
                { name: "GitHub", icon: Github, href: profile.socials.github },
                { name: "LinkedIn", icon: Linkedin, href: profile.socials.linkedin },
                { name: "Instagram", icon: Instagram, href: profile.socials.instagram },
                { name: "Email", icon: Mail, href: `mailto:${profile.email}` },
              ].map((s) => {
                const IconComponent = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300 hover:-translate-y-1 hover:border-[#5850E5] hover:text-[#5850E5] shadow-sm ${
                      darkMode
                        ? "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
                        : "bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT SIDE: Portfolio Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 relative flex items-center justify-center w-full max-w-full"
          >
            {/* Ambient Circular Back Glow */}
            <div className="absolute inset-0 m-auto w-[85%] h-[85%] bg-gradient-to-tr from-[#5850E5]/15 via-[#615FFF]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

            {/* Floating Laptop Illustration with Smooth Feathered Radial Fade */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-20 w-full max-w-xl sm:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto flex items-center justify-center pointer-events-none scale-125 sm:scale-135 md:scale-140 lg:scale-145 xl:scale-150 origin-center transition-all duration-500"
            >
              <img
                src={portfolioIllustration}
                alt="Portfolio Laptop Illustration"
                className="w-full h-auto max-h-[600px] sm:max-h-[680px] lg:max-h-[760px] xl:max-h-[820px] object-contain select-none pointer-events-none"
              />
            </motion.div>

            {/* Ambient Base Glow */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[80%] h-20 bg-[#5850E5]/20 blur-3xl rounded-full pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
