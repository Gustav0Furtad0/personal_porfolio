import React from "react";
import { cn } from "../../lib/utils";

interface SectionHeaderProps {
  index: string;
  tagline: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  tagline,
  title,
  subtitle,
  className,
  align = "left",
}) => {
  return (
    <div
      className={cn(
        "space-y-4 mb-12 sm:mb-16",
        align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl",
        className
      )}
    >
      <div className="flex items-center gap-3 font-mono text-xs text-accent tracking-widest-editorial uppercase">
        <span className="text-slate-500">// {index}</span>
        <span className="h-px w-8 bg-accent/40" />
        <span>{tagline}</span>
      </div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white">
        {title}
      </h2>

      {subtitle && (
        <p className="text-base sm:text-lg text-slate-400 font-sans leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
