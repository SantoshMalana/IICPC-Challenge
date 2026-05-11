import * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = {
  default: "bg-slate-800 text-slate-200 border-slate-700",
  success: "bg-emerald-950/50 text-emerald-400 border-emerald-800",
  warning: "bg-amber-950/50 text-amber-400 border-amber-800",
  danger: "bg-rose-950/50 text-rose-400 border-rose-800",
  info: "bg-cyan-950/50 text-cyan-400 border-cyan-800",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof badgeVariants;
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors",
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
