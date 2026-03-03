"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard, ProjectCardProps } from "./ProjectCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCarouselProps {
    projects: ProjectCardProps[];
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
    };

    // Auto-advance
    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(timer);
    }, [currentIndex, projects.length]);

    const getPositionIndex = (index: number) => {
        const diff = index - currentIndex;
        if (diff === 0) return 0;
        if (diff === 1 || (currentIndex === projects.length - 1 && index === 0)) return 1;
        if (diff === -1 || (currentIndex === 0 && index === projects.length - 1)) return -1;
        return 2; // Hidden or background
    };

    return (
        <div className="relative w-full max-w-6xl mx-auto h-[600px] flex items-center justify-center overflow-hidden py-10">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent-purple/5 blur-[120px] rounded-full z-0 pointer-events-none" />

            {/* Carousel Track */}
            <div className="relative w-full h-full flex items-center justify-center z-10 perspective-[1000px]">
                <AnimatePresence initial={false}>
                    {projects.map((project, index) => {
                        const position = getPositionIndex(index);
                        if (position === 2) return null; // Don't render cards too far away

                        return (
                            <motion.div
                                key={project.title}
                                initial={false}
                                animate={{
                                    scale: position === 0 ? 1 : 0.85,
                                    x: position === 0 ? "0%" : position === 1 ? "60%" : "-60%",
                                    z: position === 0 ? 0 : -100,
                                    rotateY: position === 0 ? 0 : position === 1 ? -15 : 15,
                                    opacity: position === 0 ? 1 : 0.5,
                                    zIndex: position === 0 ? 30 : 20,
                                }}
                                transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                                className="absolute top-0 w-full max-w-md h-full flex items-center justify-center"
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                <div className={cn(
                                    "w-full transition-all duration-500",
                                    position === 0 ? "" : "pointer-events-none blur-[1px]"
                                )}>
                                    <ProjectCard {...project} />
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Navigation Controls */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-6 z-40">
                <button
                    onClick={prevSlide}
                    className="w-10 h-10 rounded-full border border-primary-surface bg-primary-base flex items-center justify-center text-text-muted hover:text-accent-teal hover:border-accent-teal hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all"
                >
                    <ChevronLeft size={20} />
                </button>

                <div className="flex gap-2">
                    {projects.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={cn(
                                "h-2 rounded-full transition-all duration-300",
                                currentIndex === index
                                    ? "w-8 bg-accent-teal shadow-[0_0_10px_rgba(0,240,255,0.8)]"
                                    : "w-2 bg-primary-surface hover:bg-white/50"
                            )}
                        />
                    ))}
                </div>

                <button
                    onClick={nextSlide}
                    className="w-10 h-10 rounded-full border border-primary-surface bg-primary-base flex items-center justify-center text-text-muted hover:text-accent-teal hover:border-accent-teal hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all"
                >
                    <ChevronRight size={20} />
                </button>
            </div>
        </div>
    );
}
