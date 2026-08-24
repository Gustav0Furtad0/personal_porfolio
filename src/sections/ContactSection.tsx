import React, { useState, useEffect } from "react";
import { profileData } from "../data/profile";
import { scrollToTarget } from "../hooks/useLenis";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { GithubIcon, LinkedinIcon } from "../components/icons/BrandIcons";
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  ArrowUp,
  FileText,
  Clock,
  Phone,
  MapPin,
  Sparkles,
  Send,
  Terminal,
  Zap,
  Bot,
  Database,
  Cloud,
  Briefcase,
  MessageSquare,
} from "lucide-react";

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [time, setTime] = useState<string>("");
  const [customNotes, setCustomNotes] = useState("");

  const { language } = useLanguage();
  const t = translations[language].contact;

  const projectTypeIcons = [Zap, Bot, Database, Cloud, Briefcase, MessageSquare];

  const [selectedTypeIdx, setSelectedTypeIdx] = useState(0);
  const [selectedUrgencyIdx, setSelectedUrgencyIdx] = useState(0);

  const selectedType = t.projectTypes[selectedTypeIdx] || t.projectTypes[0];
  const selectedUrgency = t.urgencyLevels[selectedUrgencyIdx] || t.urgencyLevels[0];

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setTime(new Intl.DateTimeFormat(language === "pt" ? "pt-BR" : "en-US", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [language]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch (err) {
      console.error("Falha ao copiar:", err);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(profileData.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } catch (err) {
      console.error("Falha ao copiar telefone:", err);
    }
  };

  const generatedSubject = `${selectedType.subject} [${selectedUrgency.label}]`;
  const generatedBody = `${t.emailTemplate.greeting}\n\n${t.emailTemplate.focus} ${selectedType.label}.\n${t.emailTemplate.timeline} ${selectedUrgency.label}.\n\n${t.emailTemplate.details}\n${customNotes || t.emailTemplate.defaultDetails}\n\n${t.emailTemplate.regards}`;

  const handleCopyFormattedMessage = async () => {
    try {
      await navigator.clipboard.writeText(`${t.subjectLabel} ${generatedSubject}\n\n${generatedBody}`);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch (err) {
      console.error("Falha ao copiar mensagem:", err);
    }
  };

  const mailtoUrl = `mailto:${profileData.email}?subject=${encodeURIComponent(generatedSubject)}&body=${encodeURIComponent(generatedBody)}`;

  const renderSocialIcon = (icon: string) => {
    switch (icon) {
      case "github":
        return <GithubIcon className="w-4 h-4 text-slate-400 group-hover:text-accent transition-colors" />;
      case "linkedin":
        return <LinkedinIcon className="w-4 h-4 text-slate-400 group-hover:text-accent transition-colors" />;
      case "mail":
        return <Mail className="w-4 h-4 text-slate-400 group-hover:text-accent transition-colors" />;
      case "file-text":
        return <FileText className="w-4 h-4 text-slate-400 group-hover:text-accent transition-colors" />;
      default:
        return <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-accent transition-colors" />;
    }
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 sm:pt-32 pb-16 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto bg-background border-t border-white/[0.06]"
    >
      {/* Top Header Tag */}
      <div className="flex items-center gap-3 font-mono text-xs text-accent tracking-widest-editorial uppercase mb-8">
        <span className="text-slate-500">// 06</span>
        <span className="h-px w-8 bg-accent/40" />
        <span>{t.tagline}</span>
      </div>

      {/* Main Title & Statement */}
      <div className="space-y-4 mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white uppercase leading-none">
          {t.title} <br />
          <span className="text-accent">{t.titleHighlight}</span>
        </h2>
        <p className="text-sm sm:text-lg text-slate-300 font-sans max-w-2xl leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      {/* Interactive Contact Playground (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 pb-16 border-b border-white/[0.08]">
        {/* Left Column: Interactive Project Intent & Message Simulator */}
        <div className="lg:col-span-7 space-y-6 bg-white/[0.02] border border-white/[0.08] p-6 sm:p-8 rounded-sm">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
            <span className="font-mono text-xs text-accent uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              {t.simulatorTitle}
            </span>
            <span className="text-[10px] font-mono text-slate-500">{t.simulatorClick}</span>
          </div>

          {/* 1. Project Type Selector Chips */}
          <div className="space-y-2">
            <label className="block font-mono text-[11px] text-slate-400 uppercase tracking-wider">
              {t.step1}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {t.projectTypes.map((type, pIdx) => {
                const isSelected = selectedTypeIdx === pIdx;
                const Icon = projectTypeIcons[pIdx] || Zap;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedTypeIdx(pIdx)}
                    className={`p-3 rounded-sm text-left transition-all duration-200 border flex items-center gap-2.5 cursor-pointer ${
                      isSelected
                        ? "bg-accent/15 border-accent text-white shadow-[0_0_15px_rgba(245,158,11,0.25)] font-semibold"
                        : "bg-white/[0.02] border-white/[0.06] text-slate-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isSelected ? "text-accent" : "text-slate-400"}`} />
                    <span className="text-xs font-mono">{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Urgency Selector */}
          <div className="space-y-2 pt-2">
            <label className="block font-mono text-[11px] text-slate-400 uppercase tracking-wider">
              {t.step2}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {t.urgencyLevels.map((urgency, uIdx) => {
                const isSelected = selectedUrgencyIdx === uIdx;
                return (
                  <button
                    key={urgency.id}
                    type="button"
                    onClick={() => setSelectedUrgencyIdx(uIdx)}
                    className={`py-2 px-2 rounded-sm text-center font-mono text-xs transition-all border cursor-pointer ${
                      isSelected
                        ? "bg-accent text-black font-bold border-accent"
                        : "bg-white/[0.02] border-white/[0.06] text-slate-300 hover:border-white/20"
                    }`}
                  >
                    {urgency.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Optional note input */}
          <div className="space-y-2 pt-2">
            <label className="block font-mono text-[11px] text-slate-400 uppercase tracking-wider">
              {t.step3}
            </label>
            <input
              type="text"
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder={t.inputPlaceholder}
              className="w-full bg-[#08090d] border border-white/[0.08] focus:border-accent p-3 rounded-sm font-sans text-xs text-white placeholder:text-slate-600 focus:outline-none transition-colors"
            />
          </div>

          {/* 4. Live Terminal Draft Preview */}
          <div className="mt-4 p-4 rounded-sm bg-[#06070a] border border-white/[0.06] space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.04] text-[10px] text-slate-500">
              <span className="flex items-center gap-1.5 text-accent">
                <Terminal className="w-3 h-3" />
                {t.previewTitle}
              </span>
              <span>{profileData.email}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              <strong className="text-slate-300">{t.subjectLabel}</strong> {generatedSubject}
            </p>
          </div>

          {/* Action Trigger Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a
              href={mailtoUrl}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-accent hover:bg-accent/90 text-black font-mono text-xs font-bold transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)] cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{t.btnOneClick}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyFormattedMessage}
              className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-sm bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/10 hover:border-accent transition-all font-mono text-xs cursor-pointer"
            >
              {copiedMessage ? (
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  <Check className="w-3.5 h-3.5" />
                  {t.copied}
                </span>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-accent" />
                  <span>{t.btnCopy}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Direct Fast Actions, Socials & Live Clock */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          {/* Quick Copy Contact Cards */}
          <div className="space-y-3">
            <span className="font-mono text-xs text-slate-400 uppercase tracking-wider block">
              {t.directAccess}
            </span>

            {/* Email Box */}
            <button
              onClick={handleCopyEmail}
              className="w-full flex items-center justify-between p-4 rounded-sm bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.08] hover:border-accent transition-all text-left group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">{t.emailLabel}</span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-white group-hover:text-accent transition-colors">
                    {profileData.email}
                  </span>
                </div>
              </div>

              {copiedEmail ? (
                <span className="flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded text-xs font-mono font-bold">
                  <Check className="w-3 h-3" />
                  {t.copied}
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[11px] font-mono text-slate-400 group-hover:text-white">
                  <Copy className="w-3.5 h-3.5" />
                  {language === "pt" ? "Copiar" : "Copy"}
                </span>
              )}
            </button>

            {/* Phone Box */}
            <button
              onClick={handleCopyPhone}
              className="w-full flex items-center justify-between p-4 rounded-sm bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.08] hover:border-accent transition-all text-left group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-400 block uppercase">{t.phoneLabel}</span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-white group-hover:text-accent transition-colors">
                    {profileData.phone}
                  </span>
                </div>
              </div>

              {copiedPhone ? (
                <span className="flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded text-xs font-mono font-bold">
                  <Check className="w-3 h-3" />
                  {t.copied}
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[11px] font-mono text-slate-400 group-hover:text-white">
                  <Copy className="w-3.5 h-3.5" />
                  {language === "pt" ? "Copiar" : "Copy"}
                </span>
              )}
            </button>
          </div>

          {/* Social Links */}
          <div className="space-y-2">
            <span className="font-mono text-xs text-slate-400 uppercase tracking-wider block">
              {t.socialsLabel}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {profileData.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-sm bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] hover:border-accent/40 text-slate-300 hover:text-white transition-all text-xs font-mono group"
                >
                  <div className="flex items-center gap-2">
                    {renderSocialIcon(social.icon)}
                    <span>{social.label}</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Real-Time Clock & Location Card */}
          <div className="p-4 rounded-sm bg-white/[0.02] border border-white/[0.06] font-mono text-xs space-y-2.5">
            <div className="flex items-center justify-between text-slate-400">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-accent" />
                <span>{t.timeLabel}</span>
              </span>
              <span className="text-white font-bold text-sm tracking-wider">{time || "20:00:00"}</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/[0.04]">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-500" />
                <span>{t.baseLabel}</span>
              </span>
              <span className="text-slate-300">{t.baseValue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar & Smooth Back to Top */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-400">
        <div>
          <span>© {new Date().getFullYear()} {profileData.name}.</span>
          <span className="hidden sm:inline"> {t.rights}</span>
        </div>

        <div className="flex items-center gap-6">
          <span className="text-slate-400 hidden md:inline">
            FullStack Engineer · Python · TypeScript · AI
          </span>

          <button
            onClick={() => scrollToTarget("#hero")}
            className="flex items-center gap-2 text-slate-400 hover:text-accent transition-colors group cursor-pointer"
          >
            <span>{t.backToTop}</span>
            <div className="w-5 h-5 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent group-hover:-translate-y-0.5 transition-transform">
              <ArrowUp className="w-3 h-3 text-slate-400 group-hover:text-accent" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};
