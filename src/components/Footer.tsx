import { ArrowUp, Github, Linkedin, Instagram } from "lucide-react";
import { usePortfolioStore } from "../lib/store";

export function Footer({ darkMode }: { darkMode: boolean }) {
  const { data } = usePortfolioStore();
  const { profile } = data;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={`py-12 border-t transition-colors ${darkMode ? "bg-[#0A0A0C] border-white/10 text-white/70" : "bg-white border-zinc-200 text-zinc-600"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Right Controls */}
        <div className="flex items-center gap-4 ml-auto">
          <div className="flex items-center gap-2">
            {[
              { name: "GitHub", icon: Github, href: profile.socials.github },
              { name: "LinkedIn", icon: Linkedin, href: profile.socials.linkedin },
              { name: "Instagram", icon: Instagram, href: profile.socials.instagram },
            ].map((s) => {
              const IconComp = s.icon;
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2 rounded-lg transition-colors ${darkMode ? "hover:bg-white/10 hover:text-white" : "hover:bg-zinc-100 hover:text-zinc-900"}`}
                >
                  <IconComp className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2.5 rounded-xl bg-[#5850E5]/10 text-[#5850E5] hover:bg-[#5850E5] hover:text-white transition-all duration-300 shadow-sm cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
