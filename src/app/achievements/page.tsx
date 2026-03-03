import { Section } from "@/components/ui/Section";
import { AchievementItem, type AchievementItemProps } from "@/components/ui/AchievementItem";

export const metadata = {
    title: "Achievements & Certifications | Mohammed Yusuf",
    description: "Hackathons, certifications, and academic milestones.",
};

const ACHIEVEMENTS: Omit<AchievementItemProps, "index">[] = [
    {
        title: "Featured in Samsung Newsroom",
        organization: "Samsung Electronics",
        date: "2025",
        description: "Featured in an official Samsung Newsroom article highlighting standout students from Samsung Innovation Campus who excelled at national hackathons, including our team’s achievement at the Dynamic Hackathon. The feature spotlighted real-world problem solving, technical depth in AI/IoT, and the practical impact of hands-on training.",
        type: "experience",
        image: "/images/achievements-images/SIC-Article.png",
        link: "https://news.samsung.com/in/hackathon-heroes-how-samsung-innovation-campus-is-turning-coders-into-champions"
    },
    {
        title: "2nd Place – Smart India Hackathon 2024",
        organization: "Ministry of India",
        date: "2024",
        location: "IIT Jammu, India",
        description: "Secured 2nd place at the national-level hackathon by developing a fuzz-testing based vulnerability analysis solution, focusing on input handling, memory safety, and system resilience.",
        type: "hackathon",
        image: "/images/achievements-images/SIH-2024.jpeg", // User needs to add this image
        certificateUrl: "/images/certificates-images/SIH-Finalist-Certificate-2024.jpeg"
    },
    {
        title: "Finalist – Dynamic Hackathon 2025",
        organization: "Dynamic Crane Engineers",
        date: "2025",
        location: "Pune, India",
        description: "Built an Energy Optimization & Remote Monitoring System for industrial crane operations, integrating IoT sensors, real-time monitoring, and AI-driven predictive insights for fuel and power efficiency.",
        type: "hackathon",
        image: "/images/achievements-images/Dynamic Hackathon 2025.jpeg", // User needs to add this image
        certificateUrl: "/images/certificates-images/Dynamic-Hackathon-Certificate-2025.jpeg"
    }
];

const CERTIFICATIONS: Omit<AchievementItemProps, "index">[] = [
    {
        title: "AI/ML Program 2026",
        organization: "Samsung Innovation Campus",
        date: "2026",
        description: "Completed advanced training in Artificial Intelligence and Machine Learning, focusing on data processing, model development, and applied ML system design.",
        type: "certification",
        image: "/images/achievements-images/SIC-AIML 2026.png" // User needs to add this image
    },
    {
        title: "Internet of Things 2025",
        organization: "Samsung Innovation Campus",
        date: "2025",
        description: "Developed an IoT-based Smart Billboard system integrating real-time sensor data, edge processing, and cloud-based media delivery as part of capstone training.",
        type: "certification",
        image: "/images/achievements-images/SIC-IoT 2025.png", // User needs to add this image
        certificateUrl: "/images/certificates-images/SIC-IoT-Certificate.jpeg"
    },
    {
        title: "Coding & Programming in Python 2024",
        organization: "Samsung Innovation Campus",
        date: "2024",
        description: "Completed foundational and intermediate training in Python programming, data structures, and software development principles.",
        type: "certification",
        image: "/images/achievements-images/SIC-Coding & Programming 2024.png", // User needs to add this image
        certificateUrl: "/images/certificates-images/SIC-CandP-certificate-2024.jpeg"
    },
];

export default function AchievementsPage() {
    return (
        <div className="relative min-h-screen">
            {/* Background elements */}
            <div className="fixed inset-0 pointer-events-none -z-10 bg-primary-base" />
            <div className="fixed inset-0 pointer-events-none -z-10 opacity-[0.02]"
                style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }}
            />

            <Section id="achievements-header" className="pt-32 pb-16" containerClassName="max-w-5xl">
                <div className="flex flex-col items-center text-center space-y-6">
                    <div className="w-20 h-1 bg-gradient-to-r from-accent-blue to-accent-teal rounded-full" />
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                        Compete. <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-teal">Build.</span> Learn.
                    </h1>
                    <p className="text-lg md:text-xl text-text-muted max-w-2xl font-light tracking-wide">
                        Recognitions, certifications, and program completions that demonstrate applied problem-solving and consistent technical growth.
                    </p>
                </div>
            </Section>

            {/* Hackathons & Achievements Section */}
            <Section id="achievements-timeline" className="py-12 relative max-w-5xl mx-auto">
                <div className="flex items-center gap-4 mb-12">
                    <h2 className="text-3xl font-bold text-white tracking-widest uppercase">Achievements</h2>
                    <div className="h-px flex-1 bg-gradient-to-r from-accent-blue/50 to-transparent" />
                </div>

                <div className="grid grid-cols-1 gap-6 md:gap-8">
                    {ACHIEVEMENTS.map((achievement, index) => (
                        <AchievementItem key={achievement.title} index={index} {...achievement} />
                    ))}
                </div>
            </Section>

            {/* Certifications Section */}
            <Section id="certifications-timeline" className="py-12 pb-32 relative max-w-5xl mx-auto">
                <div className="flex items-center gap-4 mb-12">
                    <h2 className="text-3xl font-bold text-white tracking-widest uppercase">Certifications</h2>
                    <div className="h-px flex-1 bg-gradient-to-r from-accent-teal/50 to-transparent" />
                </div>

                <div className="grid grid-cols-1 gap-6 md:gap-8">
                    {CERTIFICATIONS.map((cert, index) => (
                        <AchievementItem key={cert.title} index={index + ACHIEVEMENTS.length} {...cert} />
                    ))}
                </div>
            </Section>
        </div>
    );
}
