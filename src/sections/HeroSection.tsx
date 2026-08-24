import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Code2, Sparkles, Terminal, Cpu, Database, Zap, RefreshCw } from "lucide-react";
import { scrollToTarget } from "../hooks/useLenis";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const card3DRef = useRef<HTMLDivElement>(null);
  const firstNameRef = useRef<HTMLHeadingElement>(null);
  const lastNameRef = useRef<HTMLHeadingElement>(null);
  const titleWrapperRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const techTickerRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const metaGridRef = useRef<HTMLDivElement>(null);

  const { language } = useLanguage();
  const t = translations[language].hero;

  // Interactive System Mode State
  const modes = [
    { label: t.sysReady, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30" },
    { label: t.perfMode, color: "text-accent", bg: "bg-accent/10", border: "border-accent/30" },
    { label: t.aiHarness, color: "text-sky-400", bg: "bg-sky-500/10", border: "border-sky-500/30" },
  ];
  const [currentModeIdx, setCurrentModeIdx] = useState(0);
  const [clickedTech, setClickedTech] = useState<string | null>(null);

  // Direct GPU-accelerated 3D Parallax Tilt
  useEffect(() => {
    const container = containerRef.current;
    const card = card3DRef.current;
    if (!container || !card) return;

    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      targetTiltX = (y / (rect.height / 2)) * -6;
      targetTiltY = (x / (rect.width / 2)) * 6;
    };

    const handleMouseLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    const updateTilt = () => {
      currentTiltX += (targetTiltX - currentTiltX) * 0.15;
      currentTiltY += (targetTiltY - currentTiltY) * 0.15;

      if (card) {
        card.style.transform = `perspective(1000px) rotateX(${currentTiltX.toFixed(2)}deg) rotateY(${currentTiltY.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(updateTilt);
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    container.addEventListener("mouseleave", handleMouseLeave);
    rafId = requestAnimationFrame(updateTilt);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Entrance animation
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        firstNameRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.1 }
      )
      .fromTo(
        lastNameRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9 },
        "-=0.7"
      )
      .fromTo(
        subtitleRef.current,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        "-=0.5"
      )
      .fromTo(
        metaGridRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.4"
      )
      .fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        "-=0.2"
      );

      // Scroll-driven scrub animation
      if (containerRef.current && titleWrapperRef.current) {
        gsap.to(titleWrapperRef.current, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
          scale: 0.92,
          y: 40,
          opacity: 0.45,
          ease: "none",
        });

        gsap.to(techTickerRef.current, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
          x: -80,
          opacity: 0,
          ease: "none",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleTechClick = (tech: string) => {
    setClickedTech(tech);
    setTimeout(() => setClickedTech(null), 2000);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-12 px-4 sm:px-6 md:px-12 bg-subtle-grid overflow-hidden border-b border-white/[0.06] perspective-[1200px]"
    >
      {/* Top architectural coordinates & Interactive Mode Selector */}
      <div
        ref={metaGridRef}
        className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-slate-400 border-b border-white/[0.06] pb-4"
      >
        {/* Interactive Mode Badge */}
        <button
          onClick={() => setCurrentModeIdx((prev) => (prev + 1) % modes.length)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-sm border transition-all duration-300 font-mono text-xs cursor-pointer group ${modes[currentModeIdx].bg} ${modes[currentModeIdx].border}`}
          title="Toggle system operational mode"
        >
          <Terminal className="w-3.5 h-3.5 text-accent group-hover:rotate-12 transition-transform" />
          <span className={`font-bold ${modes[currentModeIdx].color}`}>
            {modes[currentModeIdx].label}
          </span>
          <RefreshCw className="w-3 h-3 text-slate-500 group-hover:text-white transition-colors ml-1" />
        </button>

        <div className="hidden sm:flex items-center gap-4 text-slate-300">
          <span className="flex items-center gap-1.5 text-accent/90">
            <Cpu className="w-3.5 h-3.5" />
            <span>PYTHON & TS</span>
          </span>
          <span className="text-slate-600">/</span>
          <span className="flex items-center gap-1.5 text-accent/90">
            <Database className="w-3.5 h-3.5" />
            <span>REDIS · ELASTIC · POSTGRES</span>
          </span>
          <span className="text-slate-600">/</span>
          <span>CUA & IA LOCAL</span>
        </div>

        <div className="flex items-center gap-2 text-slate-300 font-mono text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>{t.coordinates}</span>
        </div>
      </div>

      {/* Centerpiece Hero Typography with 120Hz GPU 3D Tilt */}
      <div
        ref={card3DRef}
        className="max-w-7xl w-full mx-auto my-auto py-8 sm:py-16 flex flex-col justify-center will-change-transform"
      >
        <div
          ref={titleWrapperRef}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs text-accent tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.badge}</span>
            <span className="h-px w-10 bg-accent/40 hidden sm:inline-block"></span>
            <span className="text-slate-400 hidden sm:inline-block">{t.badgeSubtitle}</span>
          </div>

          {/* Solid Monumental Typography */}
          <div className="space-y-1 sm:space-y-2 select-none">
            <h1
              ref={firstNameRef}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tighter text-white leading-none uppercase tracking-tight block hover:text-accent transition-colors duration-300"
            >
              Gustavo
            </h1>
            <h1
              ref={lastNameRef}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tighter text-slate-400 hover:text-white transition-colors duration-500 leading-none uppercase tracking-tight block"
            >
              Furtado
            </h1>
          </div>
        </div>

        {/* Role and Statement */}
        <div
          ref={subtitleRef}
          className="mt-8 sm:mt-12 flex flex-col md:flex-row md:items-end justify-between gap-6 pt-6 border-t border-white/[0.08]"
        >
          <div className="max-w-2xl">
            <p className="text-base sm:text-xl text-slate-200 font-sans font-light leading-relaxed">
              {language === "pt" ? (
                <>
                  Especialista em <strong className="font-semibold text-white">APIs de larga escala</strong>, gerenciamento de bancos de dados e alta performance (Redis, Elasticsearch, Postgres). Desenvolvimento de serviços em <strong className="font-semibold text-white">Python</strong> e <strong className="font-semibold text-white">TypeScript</strong>, automação autônoma com <strong className="font-semibold text-accent">CUA / IA</strong> e infraestrutura em nuvem.
                </>
              ) : (
                <>
                  Specialist in <strong className="font-semibold text-white">large-scale APIs</strong>, database management, and high performance (Redis, Elasticsearch, Postgres). Engineering scalable services with <strong className="font-semibold text-white">Python</strong> and <strong className="font-semibold text-white">TypeScript</strong>, autonomous automation with <strong className="font-semibold text-accent">CUA / AI</strong>, and cloud infrastructure.
                </>
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={() => scrollToTarget("#journey")}
              className="px-5 py-3 rounded-sm bg-accent hover:bg-accent/90 text-black font-mono text-xs font-bold tracking-wider transition-all transform hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] text-center cursor-pointer"
            >
              {t.btnExplore}
            </button>
            <button
              onClick={() => scrollToTarget("#contact")}
              className="px-5 py-3 rounded-sm bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/10 hover:border-accent font-mono text-xs tracking-wider transition-all text-center cursor-pointer flex items-center justify-center gap-2"
            >
              <Zap className="w-3.5 h-3.5 text-accent" />
              <span>{t.btnContact}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Ticker & Interactive Tech Pills */}
      <div className="max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-white/[0.06]">
        {/* Interactive Clickable Tech Pills */}
        <div
          ref={techTickerRef}
          className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400"
        >
          <span className="text-white font-medium flex items-center gap-1.5 mr-1">
            <Code2 className="w-3.5 h-3.5 text-accent" />
            {t.stackLabel}
          </span>

          {["Python", "FastAPI", "TypeScript", "Redis", "Elasticsearch", "PostgreSQL", "CUA / IA", "Docker"].map(
            (tech) => (
              <button
                key={tech}
                onClick={() => handleTechClick(tech)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono border transition-all cursor-pointer ${
                  clickedTech === tech
                    ? "bg-accent text-black border-accent font-bold scale-105"
                    : "bg-white/[0.03] text-slate-300 border-white/[0.08] hover:border-accent/40 hover:text-white"
                }`}
              >
                {tech}
              </button>
            )
          )}
        </div>

        {/* Scroll CTA */}
        <div
          ref={scrollIndicatorRef}
          onClick={() => scrollToTarget("#intro")}
          className="cursor-pointer group flex items-center gap-3 font-mono text-xs text-slate-400 hover:text-accent transition-colors shrink-0"
        >
          <span className="tracking-widest uppercase text-[11px]">{t.scrollCta}</span>
          <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:translate-y-1 transition-all">
            <ArrowDown className="w-3 h-3 text-slate-300 group-hover:text-accent" />
          </div>
        </div>
      </div>
    </section>
  );
};
