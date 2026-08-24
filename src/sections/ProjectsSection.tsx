import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectsData } from "../data/projects";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Badge } from "../components/ui/Badge";
import { GithubIcon } from "../components/icons/BrandIcons";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { ArrowUpRight, Activity, CheckCircle2, Terminal, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const { language } = useLanguage();
  const t = translations[language].projects;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        if (!card) return;

        gsap.fromTo(
          card,
          {
            y: 50,
            opacity: 0.85,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 40%",
              scrub: 0.5,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative py-28 sm:py-36 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-b border-white/[0.06]"
    >
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <SectionHeader
          index="04"
          tagline={t.tagline}
          title={t.title}
          subtitle={t.subtitle}
          className="mb-0"
        />

        {/* Real Status Indicator */}
        <div className="flex items-center gap-2 font-mono text-xs text-slate-400 bg-white/[0.02] border border-white/[0.06] px-3.5 py-2 rounded-sm shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{t.statusProd}</span>
        </div>
      </div>

      {/* Fluid Vertical Systems Showcase */}
      <div className="space-y-12 sm:space-y-16">
        {projectsData.map((project, index) => {
          const title = (language === "en" && project.titleEn) ? project.titleEn : project.title;
          const subtitle = (language === "en" && project.subtitleEn) ? project.subtitleEn : project.subtitle;
          const category = (language === "en" && project.categoryEn) ? project.categoryEn : project.category;
          const description = (language === "en" && project.descriptionEn) ? project.descriptionEn : project.description;
          const challenge = (language === "en" && project.challengeEn) ? project.challengeEn : project.challenge;
          const solution = (language === "en" && project.solutionEn) ? project.solutionEn : project.solution;
          const keyHighlights = (language === "en" && project.keyHighlightsEn) ? project.keyHighlightsEn : project.keyHighlights;

          return (
            <div
              key={project.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="rounded-sm bg-[#0c0e14] border border-white/[0.08] hover:border-white/20 transition-all duration-300 p-6 sm:p-10 shadow-2xl relative group overflow-hidden"
            >
              {/* Top Meta Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4 mb-6">
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-accent font-bold text-sm">{project.number}</span>
                  <span className="text-slate-600">/</span>
                  <span className="text-slate-200 font-medium">{category}</span>
                </div>
                <div className="font-mono text-xs text-slate-400 flex items-center gap-2">
                  <span>{project.year}</span>
                  <span className="text-slate-600">·</span>
                  <span className="text-emerald-400/90 flex items-center gap-1">
                    <Activity className="w-3 h-3" />
                    PROD
                  </span>
                </div>
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-2 mb-6">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white group-hover:text-accent transition-colors">
                  {title}
                </h3>
                <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed">
                  {subtitle}
                </p>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed mb-6">
                {description}
              </p>

              {/* Architecture Window: Challenge & Solution */}
              <div className="my-6 rounded-sm bg-[#06070a] border border-white/[0.06] p-5 font-mono text-xs relative overflow-hidden">
                {/* Window Header */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/[0.06] text-[11px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-slate-400 flex items-center gap-1">
                      <Terminal className="w-3 h-3 text-slate-500" />
                      architecture.spec.py
                    </span>
                  </div>
                  <span className="text-accent/90">{t.techSpec}</span>
                </div>

                {/* Challenge & Solution Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs font-sans">
                  <div className="p-4 bg-white/[0.02] border border-white/[0.04] rounded-sm space-y-1.5">
                    <span className="font-mono text-[10px] text-amber-400/90 uppercase tracking-wider block font-semibold">
                      {t.challengeTitle}
                    </span>
                    <p className="text-slate-300 leading-relaxed text-xs">
                      {challenge}
                    </p>
                  </div>

                  <div className="p-4 bg-white/[0.02] border border-white/[0.04] rounded-sm space-y-1.5">
                    <span className="font-mono text-[10px] text-emerald-400/90 uppercase tracking-wider block font-semibold">
                      {t.solutionTitle}
                    </span>
                    <p className="text-slate-300 leading-relaxed text-xs">
                      {solution}
                    </p>
                  </div>
                </div>

                {/* Key Highlights */}
                {keyHighlights && keyHighlights.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-white/[0.04] space-y-2">
                    <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-accent" />
                      {t.highlightsTitle}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {keyHighlights.map((highlight, hIdx) => (
                        <div
                          key={hIdx}
                          className="flex items-start gap-2 text-[11px] font-sans text-slate-300 bg-white/[0.015] p-2.5 rounded-sm border border-white/[0.03]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Actions & Tech Tags */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/[0.06]">
                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 shrink-0">
                  {project.links?.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/[0.05] hover:bg-white/10 text-white font-mono text-xs border border-white/10 transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.links?.live && project.links.live !== "#" && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-accent hover:bg-accent/90 text-black font-mono text-xs font-bold transition-colors"
                    >
                      <span>{t.btnView}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Subtle top active indicator */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent/20 group-hover:bg-accent transition-colors" />
            </div>
          );
        })}
      </div>
    </section>
  );
};
