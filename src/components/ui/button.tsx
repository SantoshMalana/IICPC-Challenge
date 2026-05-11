import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = {
  default: "bg-cyan-600 text-white hover:bg-cyan-500",
  destructive: "bg-rose-600 text-white hover:bg-rose-500",
  outline: "border border-slate-700 bg-transparent hover:bg-slate-800 text-slate-200",
  secondary: "bg-slate-800 text-slate-200 hover:bg-slate-700",
  ghost: "hover:bg-slate-800 text-slate-300 hover:text-slate-100",
  link: "text-cyan-400 underline-offset-4 hover:underline",
};

const buttonSizes = {
  default: "h-9 px-4 py-2",
  sm: "h-8 rounded-md px-3 text-xs",
  lg: "h-10 rounded-md px-8",
  icon: "h-9 w-9",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-500 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          buttonVariants[variant],
          buttonSizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
