import Image from "next/image";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ProjectCarousel } from "@/components/ui/ProjectCarousel";
import { SkillsSection } from "@/components/ui/SkillsSection";
import { ArrowRight, Download, Terminal, Cpu, Network, Database } from "lucide-react";

// Mock Data
const FEATURED_PROJECTS = [
  {
    title: "Pan India Bus Routes Optimization",
    description: "Engineered a full-stack AI-powered Transport Intelligence Platform that predicts travel time (R² ≈ 0.91), estimates delay risk, and recommends optimal connected routes using graph algorithms. Integrated a microservice architecture with a Python ML service, NestJS backend, Next.js dashboard, Google Maps visualization, and Gemini-powered natural language route explanations.",
    image: "/images/project-images/Pan India Bus Route Optimizer.png",
    tags: ["Next.js", "NestJS", "FastAPI", "Scikit-learn", "PostgreSQL", "Docker", "Redis", "Google Maps API", "Gemini API"],
    githubUrl: "https://github.com/yusiuuu/BusAI",
    liveUrl: "#",
    highlights: [
      "Built graph-based route engine using Dijkstra’s algorithm for connected route discovery",
      "Implemented operator reliability scoring and delay risk classification",
      "Designed microservice-based architecture with model serialization and caching"
    ],
  },
  {
    title: "OptiBuild - AI Construction Optimizer",
    description: "Engineered an AI-driven construction planning platform that optimizes project schedules, resource allocation, and cost-risk tradeoffs using metaheuristic algorithms (PSO & ACO). Implemented What-If scenario simulations to quantify delay impact, resource reductions, and material shortages with real-time Gantt and utilization visualizations.",
    image: "/images/project-images/OptiBuild.png",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "PSO", "ACO", "DEAP", "Recharts", "Docker", "Supabase"],
    githubUrl: "https://github.com/yusiuuu/OptiBuild",
    liveUrl: "#",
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
    liveUrl: "#",
    highlights: [
      "Integrated PIR, DHT11, and sound sensors to drive context-aware ad selection logic",
      "Implemented real-time edge processing on Raspberry Pi for efficient decision-making",
      "Built backend–frontend pipeline with cloud-based media fetching and dynamic video display",
      "Designed energy-efficient workflow triggering playback only upon motion detection"
    ],
  }
];



export default function Home() {
  return (
    <>
      <Section id="hero" className="pt-32 pb-20 md:pt-48 md:pb-32 min-h-[90vh] flex flex-col justify-center">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 w-full">
          {/* Main Content Side */}
          <div className="max-w-4xl flex-1 w-full text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-accent-teal mb-6 font-mono text-sm tracking-widest uppercase">
              <Terminal size={16} />
              <span>Hello World, my name is</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 text-text-main">
              Mohammed Yusuf
            </h1>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 text-text-muted">
              CS Student & Emerging Developer
            </h2>

            <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              Passionate Computer Science student focused on learning backend architecture, applied AI, and exploring real-world IoT systems through hands-on projects.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Button asChild size="lg">
                <Link href="/images/Mohammed_Yusuf_Resume.pdf">
                  Resume <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Contact Me</Link>
              </Button>
            </div>
          </div>

          {/* Avatar Side */}
          <div className="lg:w-1/3 flex justify-center lg:justify-end shrink-0 relative mb-8 lg:mb-0">
            {/* Cyber background orbital glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent-teal/20 blur-[100px] rounded-full z-[-1]" />

            <div className="relative w-64 h-64 md:w-80 md:h-80 xl:w-96 xl:h-96 rounded-full border border-white/10 bg-primary-surface overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.1)] group">
              <Image
                src="/images/pfp.jpeg"
                alt="Mohammed Yusuf - Software Engineer"
                fill
                priority
                className="object-cover object-top transition-all duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-base via-transparent to-transparent opacity-60 mix-blend-multiply pointer-events-none" />
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_30px_rgba(0,240,255,0.1)] pointer-events-none group-hover:shadow-[inset_0_0_50px_rgba(0,240,255,0.3)] transition-shadow duration-700" />
            </div>
          </div>
        </div>
      </Section>

      <Section id="about" className="bg-primary-surface/20 py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[150%] bg-gradient-to-tr from-accent-teal/5 via-transparent to-accent-purple/5 blur-[120px] -z-10 rounded-full pointer-events-none" />

        <div className="flex flex-col lg:flex-row gap-16 items-center max-w-6xl mx-auto">
          {/* Main About Text */}
          <div className="lg:w-1/2 text-lg text-text-muted leading-relaxed space-y-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-widest uppercase mb-4 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-teal to-accent-blue">Me</span>
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-accent-teal to-accent-blue mb-8 rounded-full shadow-[0_0_10px_rgba(0,240,255,0.5)]" />
            </div>

            <p>
              I’m a Computer Science student deeply interested in building practical, scalable systems.
              My academic journey and side projects focus on backend development, cloud applications, and data-driven solutions, where I emphasize learning clean architecture and continuous improvement.
            </p>
            <p>
              Outside of my coursework, I’ve experimented with IoT-based monitoring platforms and integrated hardware sensors with cloud services.
              I also love applying AI/ML concepts to practical use cases — from optimization logic to intelligent classification — constantly expanding my technical skill set.
            </p>
            <p className="font-medium text-white">
              My core philosophy: write clean code, learn modern technologies, and build projects that solve actual problems while growing as an engineer.
            </p>
          </div>

          {/* Core Competencies Grid */}
          <div className="lg:w-1/2 w-full relative pt-8 lg:pt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              {/* Card 1 */}
              <div className="p-6 bg-[#121217]/80 backdrop-blur-sm border border-white/5 rounded-2xl shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] hover:border-accent-teal/30 hover:-translate-y-1 transition-all duration-300 group">
                <Terminal className="text-accent-teal mb-4 w-8 h-8 drop-shadow-[0_0_8px_rgba(0,240,255,0.8)] group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-white font-bold tracking-wider mb-2 uppercase text-sm">
                  System Design & APIs
                </h3>
                <p className="text-sm text-text-muted font-light leading-relaxed">
                  Learning to build structured backend services and APIs, focusing on clean architecture and practical project constraints.
                </p>
              </div>

              {/* Card 2 */}
              <div className="p-6 bg-[#121217]/80 backdrop-blur-sm border border-white/5 rounded-2xl shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] hover:border-accent-purple/30 hover:-translate-y-1 transition-all duration-300 sm:translate-y-8 group">
                <Cpu className="text-accent-purple mb-4 w-8 h-8 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)] group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-white font-bold tracking-wider mb-2 uppercase text-sm">
                  Applied Intelligence
                </h3>
                <p className="text-sm text-text-muted font-light leading-relaxed">
                  Experimenting with data-driven models and optimization techniques to improve decision-making in practical systems.
                </p>
              </div>

              {/* Card 3 */}
              <div className="p-6 bg-[#121217]/80 backdrop-blur-sm border border-white/5 rounded-2xl shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] hover:border-accent-blue/30 hover:-translate-y-1 transition-all duration-300 group">
                <Network className="text-accent-blue mb-4 w-8 h-8 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-white font-bold tracking-wider mb-2 uppercase text-sm">
                  Connected Systems
                </h3>
                <p className="text-sm text-text-muted font-light leading-relaxed">
                  Integrating hardware and cloud components to build responsive, real-time applications.
                </p>
              </div>

              {/* Card 4 */}
              <div className="p-6 bg-[#121217]/80 backdrop-blur-sm border border-white/5 rounded-2xl shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] hover:border-orange-400/30 hover:-translate-y-1 transition-all duration-300 sm:translate-y-8 group">
                <Database className="text-orange-400 mb-4 w-8 h-8 drop-shadow-[0_0_8px_rgba(251,146,60,0.8)] group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-white font-bold tracking-wider mb-2 uppercase text-sm">
                  Data & Insights
                </h3>
                <p className="text-sm text-text-muted font-light leading-relaxed">
                  Working with structured datasets to extract patterns, build dashboards, and support informed decision-making.
                </p>
              </div>
            </div>

            {/* Background design line */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[1px] bg-gradient-to-r from-transparent via-accent-teal/20 to-transparent -rotate-45 hidden sm:block pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[1px] bg-gradient-to-r from-transparent via-accent-purple/20 to-transparent rotate-45 hidden sm:block pointer-events-none" />
          </div>
        </div>
      </Section>

      <Section id="featured-projects" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="text-center mb-10 relative z-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-[0.2em] mb-4 text-white uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            Featured Projects
          </h2>
          <p className="text-text-muted text-lg font-light tracking-wide">

          </p>
        </div>

        <ProjectCarousel projects={FEATURED_PROJECTS} />

        <div className="flex justify-center mt-12 relative z-20">
          <Link
            href="/projects"
            className="px-8 py-4 rounded-full border border-accent-teal/50 bg-accent-teal/5 text-accent-teal font-bold tracking-[0.15em] uppercase hover:bg-accent-teal/20 hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 flex items-center gap-3"
          >
            Access All Nodes <ArrowRight size={20} />
          </Link>
        </div>
      </Section>

      <SkillsSection />
    </>
  );
}
