"use client";

import { Section } from "@/components/ui/Section";
import { MapPin, Mail, Phone, Calendar, Send } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ContactPage() {
    const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormStatus("submitting");
        // Simulate submission
        setTimeout(() => {
            setFormStatus("success");
            setTimeout(() => setFormStatus("idle"), 3000);
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-accent-purple/50 to-transparent" />
            <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-accent-purple/10 blur-[150px] rounded-full z-0 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-teal/10 blur-[150px] rounded-full z-0 pointer-events-none" />

            {/* Glowing Grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] z-0 pointer-events-none opacity-50" />

            <div className="w-full max-w-6xl relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">

                {/* Left Side: Header & Info */}
                <div className="lg:col-span-2 flex flex-col justify-center space-y-10">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-teal/10 border border-accent-teal/20 text-accent-teal text-xs font-mono font-bold tracking-widest uppercase mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-teal"></span>
                            </span>
                            System Online
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-4 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                            Initialize <br className="hidden lg:block" /> Connection
                        </h1>
                        <p className="text-text-muted text-lg font-light tracking-wide max-w-md">
                            Ready to transform your vision into reality? Send a transmission and let's engineer something extraordinary.
                        </p>
                    </div>

                    <div className="flex flex-col space-y-6">
                        <a href="mailto:mohammedyusufy70@gmail.com" className="flex items-center gap-5 group">
                            <div className="w-12 h-12 rounded-xl bg-primary-surface border border-white/5 flex items-center justify-center text-accent-blue shadow-inner group-hover:border-accent-blue/50 group-hover:bg-accent-blue/10 transition-all duration-300 transform group-hover:-translate-y-1">
                                <Mail size={22} />
                            </div>
                            <div>
                                <h4 className="text-white text-sm font-bold tracking-widest uppercase mb-1 drop-shadow-sm group-hover:text-accent-blue transition-colors">Email</h4>
                                <p className="text-text-muted text-sm font-light transition-colors group-hover:text-white">mohammedyusufy70@gmail.com</p>
                            </div>
                        </a>

                        <a href="tel:+91 7892311408" className="flex items-center gap-5 group">
                            <div className="w-12 h-12 rounded-xl bg-primary-surface border border-white/5 flex items-center justify-center text-orange-400 shadow-inner group-hover:border-orange-400/50 group-hover:bg-orange-400/10 transition-all duration-300 transform group-hover:-translate-y-1">
                                <Phone size={22} />
                            </div>
                            <div>
                                <h4 className="text-white text-sm font-bold tracking-widest uppercase mb-1 drop-shadow-sm group-hover:text-orange-400 transition-colors">Phone</h4>
                                <p className="text-text-muted text-sm font-light transition-colors group-hover:text-white">+91 7892311408</p>
                            </div>
                        </a>

                        <div className="flex items-center gap-5 group cursor-default">
                            <div className="w-12 h-12 rounded-xl bg-primary-surface border border-white/5 flex items-center justify-center text-accent-purple shadow-inner group-hover:border-accent-purple/50 group-hover:bg-accent-purple/10 transition-all duration-300 transform group-hover:-translate-y-1">
                                <MapPin size={22} />
                            </div>
                            <div>
                                <h4 className="text-white text-sm font-bold tracking-widest uppercase mb-1 drop-shadow-sm group-hover:text-accent-purple transition-colors">Location</h4>
                                <p className="text-text-muted text-sm font-light transition-colors group-hover:text-white">Bengaluru, Karnataka, India</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Contact Form */}
                <div className="lg:col-span-3">
                    <div className="bg-[#121217]/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col group hover:border-accent-purple/30 transition-colors duration-500">
                        {/* Top glow line */}
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent-purple to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

                        {formStatus === "success" ? (
                            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in zoom-in duration-500 min-h-[400px]">
                                <div className="w-24 h-24 bg-accent-teal/10 border border-accent-teal/30 text-accent-teal rounded-full flex items-center justify-center mb-2 shadow-[0_0_40px_rgba(0,240,255,0.4)] relative">
                                    <div className="absolute inset-0 rounded-full border border-accent-teal/50 animate-ping opacity-20" />
                                    <Send size={40} className="ml-2" />
                                </div>
                                <div>
                                    <h4 className="text-2xl font-bold text-white tracking-widest uppercase mb-3">Transmission Successful</h4>
                                    <p className="text-text-muted font-light text-lg">Your data packet has been securely delivered to my system.</p>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="flex flex-col flex-1 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2 group/input">
                                        <label htmlFor="name" className="text-xs font-bold tracking-widest uppercase text-text-muted ml-1 group-focus-within/input:text-accent-purple transition-colors">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            required
                                            className="w-full bg-[#0a0a0f]/80 border border-white/5 rounded-xl px-5 py-4 text-white text-sm font-light focus:outline-none focus:ring-1 focus:ring-accent-purple focus:border-accent-purple transition-all shadow-inner"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-2 group/input">
                                        <label htmlFor="email" className="text-xs font-bold tracking-widest uppercase text-text-muted ml-1 group-focus-within/input:text-accent-purple transition-colors">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            className="w-full bg-[#0a0a0f]/80 border border-white/5 rounded-xl px-5 py-4 text-white text-sm font-light focus:outline-none focus:ring-1 focus:ring-accent-purple focus:border-accent-purple transition-all shadow-inner"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2 group/input">
                                    <label htmlFor="subject" className="text-xs font-bold tracking-widest uppercase text-text-muted ml-1 group-focus-within/input:text-accent-purple transition-colors">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        required
                                        className="w-full bg-[#0a0a0f]/80 border border-white/5 rounded-xl px-5 py-4 text-white text-sm font-light focus:outline-none focus:ring-1 focus:ring-accent-purple focus:border-accent-purple transition-all shadow-inner"
                                        placeholder="Project Inquiry"
                                    />
                                </div>
                                <div className="space-y-2 flex-1 flex flex-col group/input">
                                    <label htmlFor="message" className="text-xs font-bold tracking-widest uppercase text-text-muted ml-1 group-focus-within/input:text-accent-purple transition-colors">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        required
                                        className="w-full flex-1 bg-[#0a0a0f]/80 border border-white/5 rounded-xl px-5 py-4 text-white text-sm font-light focus:outline-none focus:ring-1 focus:ring-accent-purple focus:border-accent-purple transition-all shadow-inner resize-none min-h-[150px]"
                                        placeholder="Outline your requirements..."
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={formStatus === "submitting"}
                                    className={cn(
                                        "w-full py-5 rounded-xl text-white text-sm font-bold tracking-[0.2em] uppercase text-center transition-all duration-300 transform mt-4 relative overflow-hidden group/btn",
                                        formStatus === "submitting"
                                            ? "bg-[#1a1a24] text-text-muted cursor-not-allowed border border-white/5"
                                            : "bg-[#1a1a24] border border-accent-purple/30 hover:shadow-[0_0_30px_rgba(176,38,255,0.4)] hover:-translate-y-1"
                                    )}
                                >
                                    {formStatus !== "submitting" && (
                                        <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/80 to-accent-blue/80 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                                    )}
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        {formStatus === "submitting" ? "Encrypting Packet..." : (
                                            <>
                                                Transmit Message <Send size={16} />
                                            </>
                                        )}
                                    </span>
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
