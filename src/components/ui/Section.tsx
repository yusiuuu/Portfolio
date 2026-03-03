"use client";

import { HTMLAttributes, forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps extends HTMLAttributes<HTMLElement> {
    id: string;
    title?: string;
    subtitle?: string;
    children: React.ReactNode;
    className?: string;
    containerClassName?: string;
    noPadding?: boolean;
}

export const Section = forwardRef<HTMLElement, SectionProps>(
    (
        {
            id,
            title,
            subtitle,
            children,
            className,
            containerClassName,
            noPadding = false,
            ...props
        },
        ref
    ) => {
        return (
            <section
                id={id}
                ref={ref}
                className={cn(
                    "relative",
                    !noPadding && "py-20 md:py-32",
                    className
                )}
                {...props}
            >
                <div className={cn("container mx-auto px-6 md:px-12", containerClassName)}>
                    {(title || subtitle) && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5 }}
                            className="mb-12 md:mb-16"
                        >
                            {title && (
                                <div className="flex items-center gap-4 mb-4">
                                    <h2 className="text-3xl md:text-4xl font-bold text-text-main capitalize">
                                        {title}
                                    </h2>
                                    <div className="h-[1px] flex-grow bg-primary-surface max-w-xs" />
                                </div>
                            )}
                            {subtitle && (
                                <p className="text-text-muted text-lg max-w-2xl">
                                    {subtitle}
                                </p>
                            )}
                        </motion.div>
                    )}

                    <div className="relative z-10">{children}</div>
                </div>
            </section>
        );
    }
);

Section.displayName = "Section";
