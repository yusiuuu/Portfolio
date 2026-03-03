import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Mohammed Yusuf | Software Engineer",
  description: "Software engineer focused on scalable systems, applied AI, and real-world engineering solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} font-sans antialiased text-white bg-primary-base bg-cyber-grid selection:bg-accent-teal/30 selection:text-text-main transition-colors duration-300 min-h-screen relative`}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-base/50 to-primary-base pointer-events-none -fixed z-0" />
        <div className="flex flex-col min-h-screen relative z-10">
          <Navbar />
          <main className="flex-grow pt-24">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
