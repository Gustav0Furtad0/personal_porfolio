import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whatIBuildData } from "../data/whatIBuild";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Badge } from "../components/ui/Badge";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import {
  Check,
  Sparkles,
  ChevronDown,
  Layers,
  Server,
  Bot,
  FileCode2,
  Cloud,
  Cpu,
  Package,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const WhatIBuildSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(whatIBuildData[0].id);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  const { language } = useLanguage();
  const t = translations[language].whatIBuild;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      itemsRef.current.forEach((item) => {
        if (!item) return;

        gsap.fromTo(
          item,
          {
            y: 35,
            opacity: 0.85,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              end: "top 60%",
              scrub: 0.4,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [language]);

  const getSectionIcon = (id: string) => {
    switch (id) {
      case "scalable-apis-backends":
        return Server;
      case "performance-caching-queues":
        return Layers;
      case "ai-cua-local-models":
        return Bot;
      case "data-mining-ocr-tools":
        return FileCode2;
      case "cloud-devops-linux":
        return Cloud;
      case "next-gen-rust-go":
        return Cpu;
      default:
        return Sparkles;
    }
  };

  return (
    <section
      id="what-i-build"
      ref={containerRef}
      className="relative py-28 sm:py-36 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-b border-white/[0.06]"
    >
      <SectionHeader
        index="03"
        tagline={t.tagline}
        title={t.title}
        subtitle={t.subtitle}
      />

      {/* Interactive Architectural Matrix */}
      <div className="space-y-4">
        {whatIBuildData.map((item, index) => {
          const isActive = activeId === item.id;
          const Icon = getSectionIcon(item.id);

          const title = (language === "en" && item.titleEn) ? item.titleEn : item.title;
          const subtitle = (language === "en" && item.subtitleEn) ? item.subtitleEn : item.subtitle;
          const description = (language === "en" && item.descriptionEn) ? item.descriptionEn : item.description;
          const capabilities = (language === "en" && item.capabilitiesEn) ? item.capabilitiesEn : item.capabilities;
          const deliverables = (language === "en" && item.deliverablesEn) ? item.deliverablesEn : item.deliverables;

          return (
            <div
              key={item.id}
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              onClick={() => setActiveId(isActive ? "" : item.id)}
              className={`group cursor-pointer p-6 sm:p-8 rounded-sm transition-all duration-300 border relative overflow-hidden ${
                isActive
                  ? "bg-white/[0.04] border-accent/40 shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
                  : "bg-white/[0.02] border-white/[0.06] hover:border-white/20 hover:bg-white/[0.03]"
              }`}
            >
              {/* Header Bar */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                  {/* Number & Icon Monogram */}
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xl sm:text-2xl font-bold transition-colors ${
                        isActive ? "text-accent" : "text-slate-500 group-hover:text-slate-300"
                      }`}
                    >
                      {item.number}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-sm border flex items-center justify-center transition-colors ${
                        isActive
                          ? "border-accent/40 bg-accent/10 text-accent"
                          : "border-white/10 bg-white/[0.02] text-slate-400 group-hover:text-white"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3
                      className={`text-xl sm:text-2xl md:text-3xl font-display font-bold transition-colors ${
                        isActive ? "text-white" : "text-slate-200 group-hover:text-white"
                      }`}
                    >
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 font-sans mt-1">
                      {subtitle}
                    </p>
                  </div>
                </div>

                {/* Right quick stats / chevron */}
                <div className="flex items-center gap-4">
                  {/* Quick Tech Preview */}
                  <div className="hidden sm:flex items-center gap-1.5">
                    {item.techFocus.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/[0.04] text-slate-300 border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`w-8 h-8 rounded-sm border flex items-center justify-center transition-transform duration-300 ${
                      isActive
                        ? "border-accent bg-accent/10 text-accent rotate-180"
                        : "border-white/10 text-slate-400 group-hover:text-white group-hover:border-white/30"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Always rendered / smoothly expanded details */}
              <div
                className={`transition-all duration-400 ease-in-out overflow-hidden ${
                  isActive
                    ? "max-h-[600px] opacity-100 mt-6 pt-6 border-t border-white/[0.08]"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Description & Deliverables */}
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-sm text-slate-300 leading-relaxed font-sans">
                      {description}
                    </p>

                    {/* Deliverables */}
                    <div className="space-y-2 pt-2">
                      <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Package className="w-3.5 h-3.5 text-accent" />
                        {t.deliverablesTitle}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {deliverables.map((deliv, dIdx) => (
                          <span
                            key={deliv + dIdx}
                            className="px-2.5 py-1 rounded-sm bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-300"
                          >
                            {deliv}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.techFocus.map((tech) => (
                        <Badge key={tech} variant="accent" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Capabilities Column */}
                  <div className="lg:col-span-5 bg-white/[0.02] p-4 sm:p-5 rounded-sm border border-white/[0.04] space-y-2.5">
                    <span className="font-mono text-[11px] text-accent uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      {t.capabilitiesTitle}
                    </span>
                    <div className="space-y-2 pt-1">
                      {capabilities.map((cap, capIdx) => (
                        <div
                          key={capIdx}
                          className="flex items-start gap-2 text-xs text-slate-300"
                        >
                          <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom active bar indicator */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-[2px] bg-accent transition-transform duration-300 origin-left ${
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                }`}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};
