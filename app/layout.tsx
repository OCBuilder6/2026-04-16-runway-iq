import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RunwayIQ — Know your startup runway",
  description:
    "RunwayIQ gives founders and CFOs a real-time view of burn rate, runway, and break-even. Model scenarios, track headcount costs, and raise with confidence.",
  openGraph: {
    title: "RunwayIQ — Know your startup runway",
    description: "Burn rate calculator and runway modeling for startups.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
