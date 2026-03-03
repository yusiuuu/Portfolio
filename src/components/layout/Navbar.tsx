"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Hexagon } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
    { href: "/", label: "HOME" },
    { href: "/projects", label: "PROJECTS" },
    { href: "/achievements", label: "ACHIEVEMENTS" },
    { href: "/contact", label: "CONTACT" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-500 border-b",
                isScrolled
                    ? "bg-primary-base/80 backdrop-blur-xl border-primary-surface py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
                    : "bg-transparent py-6 border-transparent"
            )}
        >
            <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 z-50 group">
                    <div className="relative flex items-center justify-center">
                        <Hexagon className="w-8 h-8 text-accent-teal fill-accent-teal/20 animate-pulse drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
                        <div className="absolute inset-0 bg-accent-purple/40 blur-md rounded-full -z-10 transition-all group-hover:bg-accent-teal/60"></div>
                    </div>
                    <span className="text-xl font-bold tracking-[0.2em] text-text-main group-hover:text-white transition-colors">
                        Portfolio<span className="text-text-muted font-light group-hover:text-accent-teal transition-colors"></span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-10">
                    {links.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "text-sm font-medium tracking-widest transition-all relative py-1",
                                    isActive
                                        ? "text-accent-teal drop-shadow-[0_0_8px_rgba(0,240,255,0.6)]"
                                        : "text-text-muted hover:text-white"
                                )}
                            >
                                {link.label}
                                {isActive && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-teal to-accent-purple"
                                        style={{ boxShadow: "0 0 10px rgba(0,240,255,0.5)" }}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden z-50 p-2 text-text-main hover:text-accent-teal transition-colors"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="fixed inset-0 top-0 pt-28 px-8 bg-primary-base/98 backdrop-blur-2xl z-40 md:hidden flex flex-col gap-8 border-b border-primary-surface"
                        >
                            {links.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={cn(
                                            "text-2xl font-bold tracking-widest transition-all",
                                            isActive
                                                ? "text-accent-teal drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]"
                                                : "text-text-muted hover:text-white"
                                        )}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}
