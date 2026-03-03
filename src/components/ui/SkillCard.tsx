"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

export interface SkillCardProps {
    name: string;
    percentage: number;
    icon: React.ReactNode;
    color: string;
    index?: number;
}

export function SkillCard({ name, percentage, icon, color, index = 0 }: SkillCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group relative flex flex-col items-center justify-center p-8 rounded-2xl bg-[#121217]/80 backdrop-blur-sm border border-white/5 overflow-hidden"
            style={{
                boxShadow: "inset 0 0 20px rgba(255,255,255,0.02), 0 10px 30px rgba(0,0,0,0.5)"
            }}
        >
            {/* Subtle glow on hover */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl z-0"
                style={{ background: `radial-gradient(circle at center, ${color}20 0%, transparent 70%)` }}
            />

            <div className="z-10 flex flex-col items-center w-full">
                <div className="mb-4 drop-shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    {icon}
                </div>

                <h4 className="text-white font-bold tracking-widest text-sm uppercase z-10 text-center">
                    {name}
                </h4>
            </div>
        </motion.div>
    );
}
