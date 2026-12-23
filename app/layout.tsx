import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Interia — Thoughtful Interior Design", description: "Thoughtful interior design for modern living." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
