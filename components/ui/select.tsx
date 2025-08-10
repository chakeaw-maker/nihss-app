import * as React from "react";
export function Select({ children }: { children: React.ReactNode }) { return <div>{children}</div>; }
export function SelectTrigger({ children, ...props }: any) { return <button {...props}>{children}</button>; }
export function SelectContent({ children }: any) { return <div>{children}</div>; }
export function SelectItem({ children, ...props }: any) { return <div {...props}>{children}</div>; }
export function SelectValue({ children }: any) { return <>{children}</>; }
