import * as React from "react";
import { cn } from "@/components/lib";

type Props = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "secondary" | "destructive" | "warning" | "success";
};

export function Badge({ className, variant="default", ...props }: Props) {
  const variants: Record<string,string> = {
    default: "bg-slate-900 text-white",
    secondary: "bg-slate-600 text-white",
    destructive: "bg-red-600 text-white",
    warning: "bg-amber-500 text-black",
    success: "bg-emerald-500 text-black",
  };
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs", variants[variant], className)} {...props} />;
}
