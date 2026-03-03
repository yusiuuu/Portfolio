"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProjectCardProps {
    title: string;
    description: string;
    image?: string;
    tags: string[];
    githubUrl?: string;
    liveUrl?: string;
    highlights?: string[];
    index?: number;
}

export function ProjectCard({
    title,
    description,
    image,
    tags,
    githubUrl,
    liveUrl,
    highlights,
    index = 0,
}: ProjectCardProps) {
    return (
        <div className="group relative flex flex-col rounded-3xl border border-white/10 bg-[#121217]/90 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-accent-purple/50 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">

            {/* Subtle inner top glow */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-teal/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Image Container with futuristic overlay */}
            {image ? (
                <div className="relative h-56 w-full overflow-hidden bg-primary-base border-b border-white/5 p-4 pb-0">
                    <div className="relative w-full h-full rounded-t-xl overflow-hidden">
                        <div className="absolute inset-0 bg-accent-teal/10 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500 z-10" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#121217]/90 to-transparent z-10" />
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </div>
                </div>
            ) : (
                <div className="relative h-48 w-full overflow-hidden bg-gradient-to-b from-primary-surface to-primary-base border-b border-white/5 p-4 flex items-center justify-center">
                    {/* Placeholder cyber art */}
                    <div className="w-full h-full border border-white/5 rounded-xl bg-cyber-grid bg-[length:20px_20px] opacity-30 mask-image:linear-gradient(to_bottom,black,transparent)" />
                    <div className="absolute text-5xl font-mono text-white/5 font-black uppercase tracking-[0.3em] rotate-12 -z-0">
                        SYSTEMS
                    </div>
                </div>
            )}

            {/* Content */}
            <div className="flex flex-col flex-grow p-8 pt-6 relative z-20">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold tracking-widest uppercase text-white group-hover:text-accent-teal transition-colors drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">
                        {title}
                    </h3>
                </div>

                <p className="text-text-muted text-sm mb-8 leading-relaxed font-light">
                    {description}
                </p>

                {/* Tags mapping to the neon pill design */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {tags.map((tag, i) => {
                        // Alternate border/text colors based on index for variety
                        const colors = [
                            "border-accent-purple text-accent-purple shadow-[0_0_10px_rgba(176,38,255,0.2)]",
                            "border-accent-teal text-accent-teal shadow-[0_0_10px_rgba(0,240,255,0.2)]",
                            "border-accent-blue text-accent-blue shadow-[0_0_10px_rgba(59,130,246,0.2)]"
                        ];
                        const colorClass = colors[i % colors.length];

                        return (
                            <span
                                key={tag}
                                className={cn(
                                    "px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border bg-transparent",
                                    colorClass
                                )}
                            >
                                {tag}
                            </span>
                        );
                    })}
                </div>

                {/* Button & Links Section */}
                <div className="flex items-center gap-4 mt-auto">
                    <Link
                        href={liveUrl || githubUrl || "#"}
                        target="_blank"
                        className="flex-grow px-6 py-3 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue text-white text-xs font-bold tracking-[0.2em] uppercase text-center hover:shadow-[0_0_20px_rgba(176,38,255,0.6)] transition-all duration-300 transform group-hover:-translate-y-1"
                    >
                        EXPLORE
                    </Link>

                    {githubUrl && (
                        <Link
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-text-muted hover:text-white hover:border-white transition-all duration-300 transform group-hover:rotate-12"
                            aria-label={`View ${title} source on GitHub`}
                        >
                            <Github size={18} />
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
