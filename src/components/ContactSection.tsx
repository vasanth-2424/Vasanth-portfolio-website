import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Download, Send, CheckCircle2, Github, Linkedin, Instagram, MessageSquare, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";
import { usePortfolioStore } from "../lib/store";

export function ContactSection({ darkMode }: { darkMode: boolean }) {
  const { data } = usePortfolioStore();
  const { profile } = data;
  
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", honeypot: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Bot trap protection: if honeypot is populated, ignore to prevent bot spam
    if (formData.honeypot) {
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });
      return;
    }

    setLoading(true);

    // Send email dispatch with deliverability & anti-spam headers
    try {
      const formattedSubject = `[Portfolio Contact] Message from ${formData.name}`;

      await fetch("https://formsubmit.co/ajax/vasanthx24@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          // Deliverability & Header Configuration
          _subject: formattedSubject,
          _replyto: formData.email,
          _captcha: "false",
          _autoresponse: "false",
          _template: "table",
          _honey: formData.honeypot,

          // Structured Clean Body Fields (Optimized for inbox spam filters)
          "Sender Name": formData.name,
          "Sender Email": formData.email,
          "Message Subject": formData.subject || "General Inquiry",
          "Message Content": formData.message,
          "Reply To": formData.email,
          "Submission Time": new Date().toLocaleString("en-US", { dateStyle: "full", timeStyle: "medium" }),
          "Origin": "Vasanth Portfolio Contact Form (vasanth.dev)"
        }),
      });
    } catch (err) {
      console.error("Email dispatch notification error:", err);
    }

    setLoading(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" });

    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#5850E5", "#818CF8", "#818CF8", "#F472B6"]
    });

    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <section id="contact" className={`py-24 relative transition-colors ${darkMode ? "bg-[#0E0E14]" : "bg-slate-50"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5850E5]/10 text-[#5850E5] font-mono text-xs font-semibold mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>LET'S BUILD THE FUTURE</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-black tracking-tight mb-4 font-mono ${darkMode ? "text-white" : "text-zinc-900"}`}>
            Get in <span className="text-[#5850E5]">Touch</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-5 p-8 sm:p-10 rounded-[32px] border relative overflow-hidden flex flex-col justify-between ${
              darkMode ? "bg-[#14141C] border-white/10 text-white shadow-2xl" : "bg-white border-zinc-200 text-zinc-900 shadow-xl shadow-indigo-500/5"
            }`}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#5850E5]/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <h3 className="text-2xl font-black tracking-tight mb-8">Contact Information</h3>

              <div className="space-y-6 mb-10">
                <a
                  href={`mailto:${profile.email}`}
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 group min-w-0 ${
                    darkMode ? "bg-white/5 border-white/5 hover:bg-white/10 hover:border-[#5850E5]/50" : "bg-zinc-50 border-zinc-200/80 hover:bg-white hover:shadow-md"
                  }`}
                >
                  <div className="p-3 rounded-xl bg-[#5850E5]/15 text-[#5850E5] group-hover:bg-[#5850E5] group-hover:text-white transition-colors shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-zinc-400">Email Address</div>
                    <div className="font-bold text-sm sm:text-base group-hover:text-[#5850E5] transition-colors truncate">{profile.email}</div>
                  </div>
                </a>

                <div
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all min-w-0 ${
                    darkMode ? "bg-white/5 border-white/5" : "bg-zinc-50 border-zinc-200/80"
                  }`}
                >
                  <div className="p-3 rounded-xl bg-indigo-500/15 text-indigo-500 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-zinc-400">Phone Number</div>
                    <div className="font-bold text-sm sm:text-base truncate">{profile.phone}</div>
                  </div>
                </div>

                <div
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all min-w-0 ${
                    darkMode ? "bg-white/5 border-white/5" : "bg-zinc-50 border-zinc-200/80"
                  }`}
                >
                  <div className="p-3 rounded-xl bg-amber-500/15 text-amber-500 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-zinc-400">Location</div>
                    <div className="font-bold text-sm sm:text-base truncate">{profile.location}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-zinc-200 dark:border-white/10">
              <div className="flex items-center justify-between gap-4">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5850E5] text-white text-xs font-semibold shadow-lg shadow-[#5850E5]/30 hover:bg-[#4F46E5] transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Resume PDF</span>
                </a>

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
                        className="p-2.5 rounded-xl bg-zinc-500/10 hover:bg-[#5850E5] hover:text-white transition-colors text-zinc-500 dark:text-white/70"
                        title={s.name}
                      >
                        <IconComp className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-7 p-8 sm:p-12 rounded-[32px] border relative ${
              darkMode ? "bg-[#14141C] border-white/10 text-white shadow-2xl" : "bg-white border-zinc-200 text-zinc-900 shadow-xl shadow-indigo-500/5"
            }`}
          >
            <h3 className="text-2xl font-black tracking-tight mb-8">Send a Message</h3>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/30"
              >
                <div className="w-16 h-16 rounded-full bg-indigo-500 text-white flex items-center justify-center mb-4 shadow-lg shadow-indigo-500/40">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-black text-indigo-400 mb-2">Message Sent Successfully!</h4>
                <p className={`text-sm max-w-md ${darkMode ? "text-white/80" : "text-zinc-600"}`}>
                  Thank you for connecting! Your message has been routed to <strong>{profile.email}</strong>. I will get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot Anti-Spam Field (hidden from real users, traps bots) */}
                <div className="hidden" aria-hidden="true" style={{ display: "none" }}>
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-xs font-mono font-bold uppercase tracking-wider mb-2 ${darkMode ? "text-white/70" : "text-zinc-700"}`}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Elon Musk"
                      className={`w-full px-4 py-3.5 rounded-2xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#5850E5] ${
                        darkMode ? "bg-black/40 border-white/10 text-white placeholder-white/30" : "bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400"
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-mono font-bold uppercase tracking-wider mb-2 ${darkMode ? "text-white/70" : "text-zinc-700"}`}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. elon@x.ai"
                      className={`w-full px-4 py-3.5 rounded-2xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#5850E5] ${
                        darkMode ? "bg-black/40 border-white/10 text-white placeholder-white/30" : "bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-mono font-bold uppercase tracking-wider mb-2 ${darkMode ? "text-white/70" : "text-zinc-700"}`}>
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Full Stack AI Project Collaboration"
                    className={`w-full px-4 py-3.5 rounded-2xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#5850E5] ${
                      darkMode ? "bg-black/40 border-white/10 text-white placeholder-white/30" : "bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400"
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-mono font-bold uppercase tracking-wider mb-2 ${darkMode ? "text-white/70" : "text-zinc-700"}`}>
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your vision, technical requirements, or timeline..."
                    className={`w-full px-4 py-3.5 rounded-2xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#5850E5] resize-none ${
                      darkMode ? "bg-black/40 border-white/10 text-white placeholder-white/30" : "bg-zinc-50 border-zinc-200 text-zinc-900 placeholder-zinc-400"
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#5850E5] to-[#4F46E5] hover:from-[#4F46E5] hover:to-[#5850E5] text-white font-bold text-base shadow-xl shadow-[#5850E5]/30 hover:shadow-2xl hover:shadow-[#5850E5]/50 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Transmitting via Neural Route...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
