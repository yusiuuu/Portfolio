"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SkillBadgeProps {
    name: string;
    category?: "programming" | "iot" | "ai" | "tools" | "other";
    index?: number;
}

export function SkillBadge({ name, category = "other", index = 0 }: SkillBadgeProps) {
    const categoryStyles = {
        programming: "bg-blue-500/10 text-blue-400 border-blue-500/20 hover:border-blue-500/50",
        iot: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:border-emerald-500/50",
        ai: "bg-purple-500/10 text-purple-400 border-purple-500/20 hover:border-purple-500/50",
        tools: "bg-orange-500/10 text-orange-400 border-orange-500/20 hover:border-orange-500/50",
        other: "bg-primary-surface/50 text-text-muted border-primary-surface hover:border-text-muted",
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ y: -2 }}
            className={cn(
                "px-4 py-2 rounded-lg border text-sm font-medium transition-colors cursor-default",
                categoryStyles[category]
            )}
        >
            {name}
        </motion.div>
    );
}
