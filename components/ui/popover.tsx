"use client";
import * as React from "react";
import { cn } from "@/components/lib";

const Ctx = React.createContext<{open:boolean; setOpen: (v:boolean)=>void} | null>(null);

export function Popover({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return <Ctx.Provider value={{open,setOpen}}><div className="relative inline-block">{children}</div></Ctx.Provider>;
}

export function PopoverTrigger({ asChild=false, children }: {asChild?: boolean; children: React.ReactElement}) {
  const ctx = React.useContext(Ctx)!;
  const props = {
    onClick: (e: any) => {
      e.preventDefault();
      ctx.setOpen(!ctx.open);
    }
  };
  return React.cloneElement(children, props);
}

export function PopoverContent({ className, children }: { className?: string; children: React.ReactNode }) {
  const ctx = React.useContext(Ctx)!;
  if (!ctx.open) return null;
  return (
    <div className={cn("absolute z-20 mt-2 w-[320px] rounded-xl border bg-white p-3 shadow-lg", className)}>
      {children}
    </div>
  );
}
