import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, ExternalLink, Download, CheckCircle2, ShieldCheck, Eye, Calendar, Building2 } from "lucide-react";
import { usePortfolioStore } from "../lib/store";
import { Certificate } from "../types";

export function CertificatesSection({ darkMode }: { darkMode: boolean }) {
  const { data } = usePortfolioStore();
  const { certificates } = data;
  
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null);

  return (
    <div className="w-full">
      {/* Grid Layout - Direct Display */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {certificates.map((cert) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={cert.id}
              className={`group relative rounded-[28px] overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                darkMode
                  ? "bg-[#14141C]/90 border-white/10 hover:border-[#5850E5]/60 hover:shadow-2xl hover:shadow-[#5850E5]/10"
                  : "bg-white border-zinc-200/80 hover:border-[#5850E5] hover:shadow-2xl hover:shadow-indigo-500/10"
              }`}
            >
              {/* Image Preview with Hover Overlay */}
              <div
                onClick={() => setPreviewCert(cert)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-800 cursor-pointer"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

                {/* Verified Badge Removed */}

                {/* Hover Eye Hint */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-3 rounded-full bg-[#5850E5] text-white shadow-xl scale-90 group-hover:scale-100 transition-transform">
                    <Eye className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#5850E5] mb-2 font-semibold">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{cert.organization}</span>
                    </span>
                  </div>

                  <h3
                    onClick={() => setPreviewCert(cert)}
                    className={`text-lg font-bold tracking-tight mb-3 cursor-pointer group-hover:text-[#5850E5] transition-colors line-clamp-2 ${
                      darkMode ? "text-white" : "text-zinc-900"
                    }`}
                  >
                    {cert.title}
                  </h3>
                </div>

                {/* Action Buttons */}
                <div className={`pt-4 border-t flex items-center justify-between gap-2 mt-4 ${darkMode ? "border-white/10" : "border-zinc-100"}`}>
                  <a
                    href={cert.image}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      darkMode
                        ? "bg-white/5 hover:bg-white/10 text-white"
                        : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800"
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </a>

                  <a
                    href={cert.image}
                    download={cert.image.split("/").pop()}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                      darkMode
                        ? "bg-white/5 hover:bg-white/10 text-white"
                        : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800"
                    }`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* FULL CERTIFICATE PREVIEW MODAL */}
      <AnimatePresence>
        {previewCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`relative w-full max-w-3xl rounded-[32px] p-6 sm:p-8 border shadow-2xl overflow-hidden my-auto ${
                darkMode ? "bg-[#14141C] border-white/15 text-white" : "bg-white border-zinc-200 text-zinc-900"
              }`}
            >
              <button
                onClick={() => setPreviewCert(null)}
                className="absolute top-6 right-6 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
              >
                ✕
              </button>

              <div className="text-center mb-6">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#5850E5]">
                  {previewCert.organization}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">{previewCert.title}</h3>
              </div>

              {/* High Res Image View */}
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl mb-8 bg-zinc-900 max-h-[500px] flex items-center justify-center">
                <img src={previewCert.image} alt={previewCert.title} className="w-full h-auto max-h-[480px] object-contain" />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={previewCert.image}
                  download={previewCert.image.split("/").pop()}
                  className="px-6 py-3 rounded-2xl bg-[#5850E5] hover:bg-indigo-600 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-[#5850E5]/30 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Image</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
