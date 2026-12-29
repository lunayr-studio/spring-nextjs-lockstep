import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spring + Next.js Lockstep",
  description: "Contract-first Java 21 / Spring Boot 3 and Next.js 15 TypeScript starter.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
