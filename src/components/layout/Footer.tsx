"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, Hexagon } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-primary-surface bg-primary-base py-16 mt-20 relative overflow-hidden">
            {/* Background glow effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-accent-teal/50 to-transparent" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent-purple/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 md:px-12 flex flex-col items-center relative z-10">
                <Link href="/" className="flex items-center gap-3 mb-8 group">
                    <Hexagon className="w-6 h-6 text-accent-teal fill-accent-teal/10" />
                    <span className="text-xl font-bold tracking-[0.2em] text-text-main group-hover:text-white transition-colors">
                        Mohammed Yusuf <span className="text-text-muted font-light group-hover:text-accent-teal transition-colors"></span>
                    </span>
                </Link>

                <div className="flex gap-8 mb-8">
                    <Link
                        href="https://github.com/yusiuuu"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-primary-surface border border-primary-surface flex items-center justify-center text-text-muted hover:text-white hover:border-accent-teal hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all duration-300"
                    >
                        <Github size={20} />
                        <span className="sr-only">GitHub</span>
                    </Link>
                    <Link
                        href="https://linkedin.com/in/mohammedyusufy70"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-primary-surface border border-primary-surface flex items-center justify-center text-text-muted hover:text-white hover:border-accent-blue hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300"
                    >
                        <Linkedin size={20} />
                        <span className="sr-only">LinkedIn</span>
                    </Link>
                    <Link
                        href="mailto:mohammedyusufy70@gmail.com"
                        className="w-10 h-10 rounded-full bg-primary-surface border border-primary-surface flex items-center justify-center text-text-muted hover:text-white hover:border-accent-pink hover:shadow-[0_0_15px_rgba(255,0,127,0.3)] transition-all duration-300"
                    >
                        <Mail size={20} />
                        <span className="sr-only">Email</span>
                    </Link>
                </div>

                <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-primary-surface to-transparent mb-8" />

                <p className="text-text-muted text-xs tracking-wider uppercase font-medium text-center">
                    © {currentYear} Mohammed Yusuf. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
