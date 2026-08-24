import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { technologyCategories } from "../data/technologies";
import { SectionHeader } from "../components/ui/SectionHeader";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { Cpu, Terminal, Database, Sparkles, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const TechSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

  const { language } = useLanguage();
  const t = translations[language].tech;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (categoriesRef.current) {
        gsap.fromTo(
          categoriesRef.current.children,
          {
            y: 35,
            opacity: 0.85,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: categoriesRef.current,
              start: "top 85%",
              end: "top 55%",
              scrub: 0.4,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [language]);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case "backend-languages":
        return Terminal;
      case "database-cache":
        return Database;
      case "ai-automation-cloud":
        return Cpu;
      default:
        return Sparkles;
    }
  };

  return (
    <section
      id="technologies"
      ref={containerRef}
      className="relative py-28 sm:py-36 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-b border-white/[0.06]"
    >
      <SectionHeader
        index="05"
        tagline={t.tagline}
        title={t.title}
        subtitle={t.subtitle}
      />

      {/* Grid of 3 Engineering Pillars */}
      <div
        ref={categoriesRef}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        {technologyCategories.map((category) => {
          const Icon = getCategoryIcon(category.id);
          const name = (language === "en" && category.nameEn) ? category.nameEn : category.name;
          const tagline = (language === "en" && category.taglineEn) ? category.taglineEn : category.tagline;

          return (
            <div
              key={category.id}
              className="p-6 sm:p-8 rounded-sm bg-white/[0.02] border border-white/[0.06] hover:border-white/20 transition-all duration-300 flex flex-col justify-between group hover:bg-white/[0.035]"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.06]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:border-accent/40 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-accent block">
                        {t.category} {category.number}
                      </span>
                      <h3 className="text-lg font-display font-bold text-white">
                        {name}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-400 font-mono mb-5">
                  {tagline}
                </div>

                {/* Clean, Fast-Scan Interactive Chips */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                  {category.items.map((tech) => {
                    const role = (language === "en" && tech.roleEn) ? tech.roleEn : tech.role;
                    return (
                      <div
                        key={tech.name}
                        className="p-2.5 rounded-sm bg-white/[0.02] hover:bg-accent/10 border border-white/[0.05] hover:border-accent/40 text-slate-300 hover:text-white transition-all duration-200 flex items-center justify-between group/chip"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent/60 group-hover/chip:bg-accent group-hover/chip:scale-125 transition-all" />
                          <span className="font-mono text-xs font-semibold text-white">
                            {tech.name}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {tech.tag && (
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/[0.04] text-accent border border-accent/20">
                              {tech.tag}
                            </span>
                          )}
                          <span className="text-[10px] font-mono text-slate-500 hidden sm:inline group-hover/chip:text-slate-400">
                            {role}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom footer metadata */}
              <div className="mt-6 pt-4 border-t border-white/[0.04] flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>{category.items.length} {t.totalTech}</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <Check className="w-3 h-3 text-emerald-400" />
                  {t.inProd}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
