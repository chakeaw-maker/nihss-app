import "./globals.css";
import React from "react";

export const metadata = {
  title: "NIHSS Calculator — Thai",
  description: "Bedside NIHSS with explanations",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className="min-h-screen bg-slate-50">{children}</body>
    </html>
  );
}
