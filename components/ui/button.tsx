import * as React from "react";
import { cn } from "@/components/lib";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost" | "secondary" | "destructive";
  size?: "default" | "icon";
};

export function Button({ className, variant="default", size="default", ...props }: Props) {
  const base = "inline-flex items-center justify-center rounded-2xl text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400/50 disabled:opacity-50 disabled:pointer-events-none";
  const variants: Record<string,string> = {
    default: "bg-black text-white hover:bg-black/85",
    outline: "border border-slate-300 bg-white hover:bg-slate-50",
    ghost: "hover:bg-slate-100",
    secondary: "bg-slate-800 text-white hover:bg-slate-700",
    destructive: "bg-red-600 text-white hover:bg-red-500",
  };
  const sizes: Record<string,string> = {
    default: "h-10 px-4 py-2",
    icon: "h-9 w-9",
  };
  return <button className={cn(base, variants[variant], sizes[size], className)} {...props} />;
}
