"use client";

import { motion } from "framer-motion";
import { SkillCard } from "./SkillCard";
import { Section } from "./Section";
import {
    TerminalSquare,
    Database,
    Cpu,
    LineChart,
    BarChart,
} from "lucide-react";
import { FaJava, FaHtml5, FaCss3Alt, FaNodeJs, FaGithub } from "react-icons/fa";
import {
    SiJavascript,
    SiMongodb,
    SiTailwindcss,
    SiReact,
    SiNumpy,
    SiPandas,
    SiScikitlearn,
    SiPostman,
    SiPytorch
} from "react-icons/si";

const SKILLS = [
    { name: "Java", percentage: 95, icon: <FaJava size={40} className="text-blue-500 group-hover:text-white transition-colors duration-500" />, color: "#3b82f6" },
    { name: "JavaScript", percentage: 88, icon: <SiJavascript size={40} className="text-yellow-400 group-hover:text-white transition-colors duration-500" />, color: "#F7DF1E" },
    { name: "Python", percentage: 93, icon: <TerminalSquare size={40} className="text-yellow-500 group-hover:text-white transition-colors duration-500" />, color: "#facc15" },
    { name: "HTML", percentage: 85, icon: <FaHtml5 size={40} className="text-orange-500 group-hover:text-white transition-colors duration-500" />, color: "#E34F26" },
    { name: "CSS", percentage: 82, icon: <FaCss3Alt size={40} className="text-blue-600 group-hover:text-white transition-colors duration-500" />, color: "#1572B6" },
    { name: "React", percentage: 95, icon: <SiReact size={40} className="text-cyan-400 group-hover:text-white transition-colors duration-500" />, color: "#61DAFB" },
    { name: "Tailwind CSS", percentage: 95, icon: <SiTailwindcss size={40} className="text-teal-400 group-hover:text-white transition-colors duration-500" />, color: "#06B6D4" },
    { name: "Node.js", percentage: 90, icon: <FaNodeJs size={40} className="text-green-500 group-hover:text-white transition-colors duration-500" />, color: "#339933" },
    { name: "SQL", percentage: 92, icon: <Database size={40} className="text-orange-400 group-hover:text-white transition-colors duration-500" />, color: "#fb923c" },
    { name: "MongoDB", percentage: 87, icon: <SiMongodb size={40} className="text-green-600 group-hover:text-white transition-colors duration-500" />, color: "#47A248" },
    { name: "PyTorch", percentage: 78, icon: <SiPytorch size={40} className="text-red-500 group-hover:text-white transition-colors duration-500" />, color: "#EE4C2C" },
    { name: "NumPy", percentage: 75, icon: <SiNumpy size={40} className="text-blue-300 group-hover:text-white transition-colors duration-500" />, color: "#013243" },
    { name: "Pandas", percentage: 75, icon: <SiPandas size={40} className="text-indigo-500 group-hover:text-white transition-colors duration-500" />, color: "#150458" },
    { name: "Matplotlib", percentage: 75, icon: <LineChart size={40} className="text-blue-700 group-hover:text-white transition-colors duration-500" />, color: "#11557c" },
    { name: "Scikit-learn", percentage: 75, icon: <SiScikitlearn size={40} className="text-orange-500 group-hover:text-white transition-colors duration-500" />, color: "#F7931E" },
    { name: "Seaborn", percentage: 75, icon: <BarChart size={40} className="text-blue-500 group-hover:text-white transition-colors duration-500" />, color: "#4C72B0" },
    { name: "Git/GitHub", percentage: 75, icon: <FaGithub size={40} className="text-white group-hover:text-gray-300 transition-colors duration-500" />, color: "#ffffff" },
    { name: "Postman", percentage: 75, icon: <SiPostman size={40} className="text-orange-500 group-hover:text-white transition-colors duration-500" />, color: "#FF6C37" },
];

const splitIndex = Math.ceil(SKILLS.length / 2);
const firstRow = SKILLS.slice(0, splitIndex);
const secondRow = SKILLS.slice(splitIndex);

export function SkillsSection() {
    return (
        <Section id="skills" className="pb-32 pt-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary-base opacity-90 -z-10" />

            {/* Cyber grid background */}
            <div
                className="absolute inset-0 -z-10 pointer-events-none opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '50px 50px'
                }}
            />

            <div className="text-center mb-24 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-[0.2em] mb-4 text-white uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        Technical Skills
                    </h2>
                    <p className="text-text-muted text-lg font-light tracking-wide">
                        Mastery of cutting-edge technologies and frameworks
                    </p>
                </motion.div>
                <div className="w-24 h-1 bg-gradient-to-r from-accent-purple to-accent-teal mx-auto mt-8 rounded-full shadow-[0_0_10px_rgba(0,240,255,0.5)]" />
            </div>

            <div className="flex flex-col gap-16 relative z-10">
                {/* First Marquee Row */}
                <div className="flex overflow-hidden relative w-full group">
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-primary-base to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-primary-base to-transparent z-10 pointer-events-none" />

                    <motion.div
                        className="flex gap-8 whitespace-nowrap min-w-max py-4"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            duration: 40,
                            ease: "linear",
                            repeat: Infinity,
                        }}
                    >
                        {[...firstRow, ...firstRow].map((skill, index) => (
                            <div key={`${skill.name}-row1-${index}`} className="w-[280px]">
                                <SkillCard {...skill} index={index} />
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Second Marquee Row (Reverse Direction) */}
                <div className="flex overflow-hidden relative w-full group">
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-primary-base to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-primary-base to-transparent z-10 pointer-events-none" />

                    <motion.div
                        className="flex gap-8 whitespace-nowrap min-w-max py-4"
                        animate={{ x: ["-50%", "0%"] }}
                        transition={{
                            duration: 40,
                            ease: "linear",
                            repeat: Infinity,
                        }}
                    >
                        {[...secondRow, ...secondRow].map((skill, index) => (
                            <div key={`${skill.name}-row2-${index}`} className="w-[280px]">
                                <SkillCard {...skill} index={index} />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Glowing Accent Orbs */}
            <div className="absolute top-1/4 left-10 w-64 h-64 bg-accent-purple/10 rounded-full blur-[100px] pointer-events-none -z-10" />
            <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-accent-teal/10 rounded-full blur-[100px] pointer-events-none -z-10" />
        </Section>
    );
}

