import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";

export const metadata = {
    title: "Projects | Mohammed Yusuf",
    description: "A showcase of engineering projects spanning distributed systems, AI, and IoT.",
};

// All Projects Data
const ALL_PROJECTS = [
    {
        title: "Pan India Bus Routes Optimization",
        description: "Engineered a production-grade AI-powered Transport Intelligence Platform that predicts travel time (R² ≈ 0.91), estimates delay risk, and recommends optimal connected routes using graph algorithms. Integrated a microservice architecture with a Python ML service, NestJS backend, Next.js dashboard, Google Maps visualization, and Gemini-powered natural language route explanations.",
        image: "/images/project-images/Pan India Bus Route Optimizer.png",
        tags: ["Next.js", "NestJS", "FastAPI", "Scikit-learn", "PostgreSQL", "Docker", "Redis", "Google Maps API", "Gemini API"],
        githubUrl: "https://github.com/yusiuuu/BusAI",
        //liveUrl: "#",
        highlights: [
            "Built graph-based route engine using Dijkstra’s algorithm for connected route discovery",
            "Implemented operator reliability scoring and delay risk classification",
            "Designed microservice-based architecture with model serialization and caching"
        ],
    },
    {
        title: "OptiBuild – AI Construction Optimizer",
        description: "Engineered an AI-driven construction planning platform that optimizes project schedules, resource allocation, and cost-risk tradeoffs using metaheuristic algorithms (PSO & ACO). Implemented What-If scenario simulations to quantify delay impact, resource reductions, and material shortages with real-time Gantt and utilization visualizations.",
        image: "/images/project-images/OptiBuild.png",
        tags: ["Next.js", "FastAPI", "PostgreSQL", "PSO", "ACO", "DEAP", "Recharts", "Docker", "Supabase"],
        githubUrl: "https://github.com/yusiuuu/OptiBuild",
        //liveUrl: "#",
        highlights: [
            "Implemented Critical Path (CPM) + metaheuristic optimization for intelligent scheduling",
            "Built scenario engine to simulate delays, resource reduction, and material shortages with risk classification",
            "Structured modular microservice architecture separating AI engine and frontend dashboard"
        ],
    },
    {
        title: "Smart IoT Billboard – Advertising System",
        description: "Built an intelligent IoT-driven advertising platform that dynamically delivers video ads based on real-time environmental conditions. Integrated motion detection, temperature sensing, and ambient noise analysis with edge processing on Raspberry Pi to optimize ad relevance and energy efficiency, supported by cloud-based media delivery.",
        image: "/images/project-images/Smart IoT Billboard.jpg",
        tags: ["Python", "Raspberry Pi", "IoT", "Cloudinary", "Edge Computing", "Sensor Integration", "HTML", "CSS"],
        githubUrl: "https://github.com/yusiuuu/IoT-Based-Smart-Billboard",
        //liveUrl: "#",
        highlights: [
            "Integrated PIR, DHT11, and sound sensors to drive context-aware ad selection logic",
            "Implemented real-time edge processing on Raspberry Pi for efficient decision-making",
            "Built backend–frontend pipeline with cloud-based media fetching and dynamic video display",
            "Designed energy-efficient workflow triggering playback only upon motion detection"
        ],
    },
    {
        title: "Football Performance Analytics",
        description: "Developed a data analysis pipeline on Kaggle football datasets to evaluate team strengths and weaknesses through event-level insights. Performed exploratory data analysis and statistical breakdowns on goals, penalties, fouls, offsides, and shot placements to extract actionable performance metrics and support strategic decision-making.",
        image: "/images/project-images/Football Data Analysis.jpg",
        tags: ["Python", "Pandas", "NumPy", "Matplotlib", "EDA", "Data Visualization", "Statistical Analysis"],
        githubUrl: "https://github.com/yusiuuu/Data-Analysis-Of-Football",
        //liveUrl: "#",
        highlights: [
            "Analyzed match-event data to identify key performance indicators such as goals timing, shot accuracy, and disciplinary records",
            "Built visual analytics including goal distribution histograms and penalty placement breakdowns",
            "Extracted actionable insights on team weaknesses (fouls, offsides, missed shots, goals conceded) to guide performance improvement"
        ],
    },
    {
        title: "OLA Ride-Sharing Analytics Dashboard",
        description: "Built an end-to-end ride-booking analytics pipeline using a 100,000+ row dataset to analyze trip patterns, revenue trends, and operational performance. Performed SQL-based data preprocessing and transformation before developing an interactive Power BI dashboard to generate business insights for ride-sharing optimization.",
        image: "/images/project-images/OLA Ride Sharing.png",
        tags: ["SQL", "Power BI", "Data Cleaning", "Data Modeling", "Business Intelligence", "Data Visualization"],
        githubUrl: "https://github.com/yusiuuu/OLA-Booking.git",
        //liveUrl: "#",
        highlights: [
            "Preprocessed and cleaned 100K+ booking records using SQL for structured analysis",
            "Designed interactive Power BI dashboards to track revenue, ride volume, cancellations, and peak demand patterns",
            "Identified key operational metrics such as high-demand time slots and booking distribution trends",
            "Applied data modeling techniques to optimize dashboard performance and insight clarity"
        ],
    }
    // {
    //     title: "Low-Latency Market Data Feed",
    //     description: "C++ application that subscribes to cryptocurrency exchange Websockets, normalizes the data, and broadcasts via ZeroMQ for algorithmic trading bots.",
    //     tags: ["C++", "ZeroMQ", "WebSockets"],
    //     githubUrl: "#",
    //     highlights: [
    //         "Maintained sub-1ms internal processing latency",
    //         "Handled bursts of up to 100,000 messages per second"
    //     ],
    // },
    // {
    //     title: "Automated Hydroponics Controller",
    //     description: "Embedded C++ system leveraging ESP32 microcontrollers to manage nutrient dosing, pH balancing, and light cycles for indoor farming.",
    //     tags: ["C++", "ESP32", "FreeRTOS", "IoT"],
    //     githubUrl: "#",
    //     highlights: [
    //         "Maintained pH balance within 0.1 variance automatically",
    //         "Reduced water usage by 30% through predictive ML modeling"
    //     ],
    // }
];

export default function ProjectsPage() {
    return (
        <>
            <Section id="projects-header" className="pt-32 pb-10" containerClassName="max-w-4xl">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-text-main">
                    Engineering Work
                </h1>
                <p className="text-lg md:text-xl text-text-muted leading-relaxed">
                    A curated set of projects demonstrating problem-solving, system thinking, and execution under real-world constraints.
                </p>
            </Section>

            <Section id="projects-grid" className="pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {ALL_PROJECTS.map((project, index) => (
                        <ProjectCard key={project.title} index={index} {...project} />
                    ))}
                </div>
            </Section>
        </>
    );
}
