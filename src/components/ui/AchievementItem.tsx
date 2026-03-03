"use client";

import { motion } from "framer-motion";
import { Award, Code, GraduationCap, MapPin, Calendar, ExternalLink } from "lucide-react";
import Image from "next/image";

export interface AchievementItemProps {
    title: string;
    organization: string;
    date: string;
    location?: string;
    description: string;
    image?: string;
    link?: string;
    certificateUrl?: string;
    type: "hackathon" | "certification" | "education" | "experience";
    index?: number;
}

export function AchievementItem({
    title,
    organization,
    date,
    location,
    description,
    image,
    link,
    certificateUrl,
    type,
    index = 0,
}: AchievementItemProps) {
    const icons = {
        hackathon: <Code className="w-5 h-5 text-accent-blue" />,
        certification: <Award className="w-5 h-5 text-accent-teal" />,
        education: <GraduationCap className="w-5 h-5 text-purple-400" />,
        experience: <Award className="w-5 h-5 text-orange-400" />,
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative group bg-[#121217]/50 border border-white/5 rounded-2xl p-6 md:p-8 hover:bg-[#1a1a24]/80 transition-all duration-300 hover:border-accent-teal/30 hover:shadow-[0_0_30px_rgba(0,240,255,0.05)]"
        >
            <div className="flex flex-col lg:flex-row gap-8 items-start">

                {/* Content Side */}
                <div className="flex-1 space-y-4 w-full">
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-primary-base border border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-300">
                                {icons[type]}
                            </div>
                            <div>
                                <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-accent-teal transition-colors flex items-center gap-2">
                                    {title}
                                    {link && (
                                        <a href={link} target="_blank" rel="noopener noreferrer" className="opacity-0 group-hover:opacity-100 transition-opacity text-text-muted hover:text-white">
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                    )}
                                </h3>
                                <p className="text-accent-purple font-medium tracking-wide text-sm mt-1">
                                    {organization}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-text-muted font-mono">
                        <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                            <Calendar className="w-4 h-4 text-accent-teal" />
                            {date}
                        </span>
                        {location && (
                            <span className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                                <MapPin className="w-4 h-4 text-accent-blue" />
                                {location}
                            </span>
                        )}
                    </div>

                    <p className="text-text-muted leading-relaxed text-sm md:text-base">
                        {description}
                    </p>

                    {certificateUrl && (
                        <div className="pt-2">
                            <a
                                href={certificateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold tracking-wide rounded-full bg-[#1a1a24] border border-white/10 hover:bg-accent-teal/10 hover:border-accent-teal/30 hover:text-accent-teal transition-all duration-300"
                            >
                                <Award className="w-4 h-4" />
                                View Certificate
                            </a>
                        </div>
                    )}
                </div>

                {/* Image Side */}
                {image && (
                    <div className="w-full lg:w-1/3 xl:w-2/5 shrink-0">
                        <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 group-hover:border-white/20 transition-colors shadow-2xl">
                            <Image
                                src={image}
                                alt={title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#121217] via-transparent to-transparent opacity-60" />
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
