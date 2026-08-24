import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "../components/ui/SectionHeader";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import {
  Layers,
  Zap,
  Bot,
  Database,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const IntroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const { language } = useLanguage();
  const t = translations[language].intro;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Scrub reveal on statement text
      if (textRef.current) {
        const words = textRef.current.querySelectorAll(".reveal-word");
        gsap.fromTo(
          words,
          {
            color: "#64748b",
          },
          {
            color: "#f8fafc",
            stagger: 0.05,
            scrollTrigger: {
              trigger: textRef.current,
              start: "top 85%",
              end: "bottom 55%",
              scrub: 0.5,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [language]);

  const words = t.statement.split(" ");

  const pillarIcons = [Zap, Database, Bot, Layers];

  return (
    <section
      id="intro"
      ref={containerRef}
      className="relative py-28 sm:py-36 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-b border-white/[0.06]"
    >
      <SectionHeader
        index="01"
        tagline={t.tagline}
        title={t.title}
      />

      {/* Narrative High-Impact Statement */}
      <div className="my-12 sm:my-16 max-w-5xl">
        <p
          ref={textRef}
          className="text-2xl sm:text-3xl md:text-4xl font-sans font-light leading-relaxed tracking-tight text-slate-200"
        >
          {words.map((word, i) => (
            <span key={`${language}-${i}`} className="reveal-word inline-block mr-[0.3em] transition-colors">
              {word}
            </span>
          ))}
        </p>
      </div>

      {/* Architectural Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-16 sm:mt-20 pt-10 border-t border-white/[0.08]">
        {t.pillars.map((pillar, idx) => {
          const Icon = pillarIcons[idx] || Zap;
          return (
            <div
              key={pillar.num}
              className="group p-6 rounded-sm bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.06] hover:border-accent/30 transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-accent">{pillar.num}</span>
                <Icon className="w-5 h-5 text-slate-400 group-hover:text-accent transition-colors" />
              </div>
              <h3 className="text-lg font-display font-semibold text-white mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                {pillar.desc}
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </div>
          );
        })}
      </div>
    </section>
  );
};
