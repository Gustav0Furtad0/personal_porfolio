import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experiencesData } from "../data/experience";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Badge } from "../components/ui/Badge";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  MapPin,
  GraduationCap,
  Award,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const JourneySection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const spineLineRef = useRef<HTMLDivElement>(null);
  const spineOrbRef = useRef<HTMLDivElement>(null);
  const milestoneRowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Central continuous energy spine animation
      if (spineLineRef.current && containerRef.current) {
        gsap.fromTo(
          spineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
              end: "bottom 85%",
              scrub: 0.6,
              onUpdate: (self) => {
                if (spineOrbRef.current) {
                  spineOrbRef.current.style.top = `${self.progress * 100}%`;
                }
              },
            },
          }
        );
      }

      // 2. Individual Milestone Scroll-Driven Scrubbing
      milestoneRowsRef.current.forEach((row, index) => {
        if (!row) return;

        const isEven = index % 2 === 0;
        const mainCard = row.querySelector(".milestone-main-card");
        const metaPanel = row.querySelector(".milestone-meta-panel");
        const nodeMarker = row.querySelector(".milestone-node-marker");
        const highlights = row.querySelectorAll(".milestone-highlight-item");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
            end: "top 35%",
            scrub: 0.5,
          },
        });

        // Node Marker ignition
        if (nodeMarker) {
          tl.fromTo(
            nodeMarker,
            { scale: 0.5, opacity: 0.3, borderColor: "rgba(255,255,255,0.1)" },
            { scale: 1.15, opacity: 1, borderColor: "#f59e0b", duration: 0.4, ease: "power2.out" }
          );
        }

        // Main Card Slide & Depth Reveal
        if (mainCard) {
          tl.fromTo(
            mainCard,
            {
              x: isEven ? -60 : 60,
              opacity: 0.15,
              scale: 0.94,
              filter: "blur(4px)",
            },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.8,
              ease: "power2.out",
            },
            "-=0.3"
          );
        }

        // Opposite Meta Panel Slide
        if (metaPanel) {
          tl.fromTo(
            metaPanel,
            {
              x: isEven ? 40 : -40,
              opacity: 0.1,
              scale: 0.95,
            },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 0.6,
              ease: "power2.out",
            },
            "-=0.6"
          );
        }

        // Stagger highlights
        if (highlights.length > 0) {
          tl.fromTo(
            highlights,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, stagger: 0.1, duration: 0.4, ease: "power1.out" },
            "-=0.3"
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative py-28 sm:py-36 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-b border-white/[0.06] overflow-hidden"
    >
      {/* Top Centered Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
        <SectionHeader
          index="02"
          tagline="Trajetória & Evolução"
          title="Evolução Profissional & Liderança Técnica"
          subtitle="Uma trajetória em zigue-zague construída com disciplina, aprendizado acelerado e entrega consistente de sistemas de alta escala."
          align="center"
          className="mb-8"
        />

        {/* Quick summary status ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs max-w-4xl mx-auto pt-2">
          <div className="p-3.5 bg-white/[0.02] border border-white/[0.06] rounded-sm text-center">
            <span className="text-slate-500 block text-[10px] uppercase">EXPERIÊNCIA</span>
            <span className="text-white font-bold text-sm">3+ Anos</span>
          </div>
          <div className="p-3.5 bg-white/[0.02] border border-white/[0.06] rounded-sm text-center">
            <span className="text-slate-500 block text-[10px] uppercase">POSIÇÃO ATUAL</span>
            <span className="text-emerald-400 font-bold text-sm">FullStack III</span>
          </div>
          <div className="p-3.5 bg-white/[0.02] border border-white/[0.06] rounded-sm text-center">
            <span className="text-slate-500 block text-[10px] uppercase">FORMAÇÃO</span>
            <span className="text-white font-bold text-xs sm:text-sm">BSI · UFJF</span>
          </div>
          <div className="p-3.5 bg-white/[0.02] border border-white/[0.06] rounded-sm text-center">
            <span className="text-slate-500 block text-[10px] uppercase">STACK PRINCIPAL</span>
            <span className="text-accent font-bold text-sm">Python & TS</span>
          </div>
        </div>
      </div>

      {/* Alternating Timeline Track with Laser Spine */}
      <div className="relative pt-6 pb-12">
        {/* Central Spine Line Background Trace on Desktop / Left Spine Line on Mobile */}
        <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/[0.06]" />

        {/* Glowing Active Laser Spine */}
        <div
          ref={spineLineRef}
          className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent via-amber-400 to-accent origin-top shadow-[0_0_16px_rgba(245,158,11,0.7)]"
        />

        {/* Traveling Energy Orb along the spine */}
        <div
          ref={spineOrbRef}
          className="hidden md:block absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-accent shadow-[0_0_20px_#f59e0b] pointer-events-none z-30 transition-transform duration-75"
          style={{ top: "0%" }}
        >
          <div className="w-full h-full rounded-full bg-white animate-ping opacity-75" />
        </div>

        {/* Milestones in Alternating Order with Scroll-Triggered Physics */}
        <div className="space-y-16 sm:space-y-24 md:space-y-32">
          {experiencesData.map((item, index) => {
            const isEven = index % 2 === 0; // Even = Left, Odd = Right

            return (
              <div
                key={item.id}
                ref={(el) => {
                  milestoneRowsRef.current[index] = el;
                }}
                className="relative flex flex-col md:flex-row items-start md:items-center w-full group will-change-transform"
              >
                {/* Central Spine Node Marker (Scroll Animated) */}
                <div
                  className={`milestone-node-marker absolute left-4 md:left-1/2 -translate-x-1/2 top-6 z-20 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    item.isCurrent
                      ? "bg-black border-accent shadow-[0_0_20px_rgba(245,158,11,0.9)]"
                      : "bg-[#090a0f] border-white/30 group-hover:border-accent"
                  }`}
                >
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      item.isCurrent ? "bg-accent animate-ping" : "bg-white/50 group-hover:bg-accent"
                    }`}
                  />
                  <div
                    className={`w-2.5 h-2.5 rounded-full absolute ${
                      item.isCurrent ? "bg-accent" : "bg-white/50 group-hover:bg-accent"
                    }`}
                  />
                </div>

                {/* Desktop Opposite Metadata Column (Symmetrically Scrubbed) */}
                <div
                  className={`hidden md:block w-[calc(50%-2.5rem)] ${
                    isEven
                      ? "order-2 ml-auto pl-10 text-left"
                      : "order-1 mr-auto pr-10 text-right"
                  }`}
                >
                  <div className="milestone-meta-panel inline-block p-5 rounded-sm bg-white/[0.02] border border-white/[0.06] hover:border-white/20 transition-all max-w-sm">
                    <div
                      className={`flex items-center gap-2 font-mono text-xs text-accent mb-1.5 ${
                        isEven ? "justify-start" : "justify-end"
                      }`}
                    >
                      {isEven ? (
                        <>
                          <ArrowRight className="w-3.5 h-3.5 text-accent" />
                          <span className="font-bold">{item.period}</span>
                        </>
                      ) : (
                        <>
                          <span className="font-bold">{item.period}</span>
                          <ArrowLeft className="w-3.5 h-3.5 text-accent" />
                        </>
                      )}
                    </div>
                    <div
                      className={`flex items-center gap-1.5 text-xs text-slate-300 font-mono ${
                        isEven ? "justify-start" : "justify-end"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.location}</span>
                    </div>

                    <div
                      className={`flex items-center gap-1.5 text-[11px] font-mono text-slate-500 mt-2 pt-2 border-t border-white/[0.04] ${
                        isEven ? "justify-start" : "justify-end"
                      }`}
                    >
                      <Sparkles className="w-3 h-3 text-accent/80" />
                      <span>MARCO 0{index + 1} DE 0{experiencesData.length}</span>
                    </div>
                  </div>
                </div>

                {/* Main Milestone Card (Scroll Scrubbed with Slide & Depth) */}
                <div
                  className={`w-full pl-12 md:pl-0 md:w-[calc(50%-2.5rem)] ${
                    isEven
                      ? "order-1 md:mr-auto"
                      : "order-2 md:ml-auto"
                  }`}
                >
                  <div
                    className={`milestone-main-card p-6 sm:p-8 rounded-sm transition-all duration-300 border ${
                      item.isCurrent
                        ? "bg-white/[0.04] border-accent/40 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
                        : "bg-white/[0.02] border-white/[0.06] hover:border-white/20 hover:bg-white/[0.035]"
                    }`}
                  >
                    {/* Top Meta info */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2 font-mono text-xs text-accent">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.period}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="flex md:hidden items-center gap-1 text-[11px] font-mono text-slate-400">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          {item.location}
                        </span>
                        {item.badge && (
                          <Badge variant="accent">{item.badge}</Badge>
                        )}
                      </div>
                    </div>

                    {/* Company & Role */}
                    <div className="space-y-1 mb-4">
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-accent transition-colors">
                        {item.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-slate-300 text-sm sm:text-base font-medium">
                        <Briefcase className="w-4 h-4 text-slate-400" />
                        <span>{item.company}</span>
                        {item.companySubtitle && (
                          <span className="text-xs text-slate-500 font-mono">· {item.companySubtitle}</span>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed mb-6">
                      {item.description}
                    </p>

                    {/* Key Highlights (Stagger Animated on Scroll) */}
                    {item.highlights && item.highlights.length > 0 && (
                      <div className="space-y-2.5 mb-6 pt-4 border-t border-white/[0.06]">
                        <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider block">
                          Destaques da Atuação:
                        </span>
                        {item.highlights.map((highlight, hIndex) => (
                          <div key={hIndex} className="milestone-highlight-item flex items-start gap-2.5 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-accent/80 shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Skills tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.skills.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-[11px]">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Single Dedicated Academic & Honors Ribbon at the bottom of the journey */}
      <div className="mt-16 p-6 sm:p-8 rounded-sm bg-white/[0.015] border border-white/[0.06] grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-0.5">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Bacharelado em Sistemas de Informação (BSI)</h4>
            <p className="text-xs text-slate-400 font-sans mt-0.5">Universidade Federal de Juiz de Fora (UFJF) · 2021 — 2025</p>
            <p className="text-[11px] text-slate-500 font-mono mt-1">Formação Técnica: SESI / SENAI (2018 — 2019)</p>
          </div>
        </div>

        <div className="flex items-start gap-3 md:border-l md:border-white/[0.06] md:pl-6">
          <div className="w-10 h-10 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-0.5">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">2x Medalhista de Bronze na OBMEP</h4>
            <p className="text-xs text-slate-400 font-sans mt-0.5">Olimpíada Brasileira de Matemática das Escolas Públicas</p>
            <p className="text-[11px] text-slate-500 font-mono mt-1">PIC - Iniciação Científica em Matemática (CNPq)</p>
          </div>
        </div>
      </div>
    </section>
  );
};
