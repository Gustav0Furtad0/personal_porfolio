import React from "react";
import { cn } from "../../lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "outline" | "subtle";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "default",
  className,
}) => {
  const variantStyles = {
    default: "bg-white/[0.04] text-slate-300 border-white/[0.08] hover:border-white/20",
    accent: "bg-accent/10 text-accent border-accent/20 hover:border-accent/40",
    outline: "bg-transparent text-slate-400 border-white/[0.08]",
    subtle: "bg-surface-elevated text-slate-300 border-surface-border",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-mono tracking-wide border transition-colors",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
