import Heading from "@/components/Heading";
import SkillsFooter, { type SkillItem } from "@/components/SkillsFotter";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  Boxes,
  Database,
  Filter,
  Globe,
  LightbulbIcon,
  Link2,
  Network,
  Search,
  Sigma,
  SlidersHorizontal,
  Users,
} from "lucide-react";

import FramerWrapper from "@/components/animation/FramerWrapper";

const devicon = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

const skillPage = () => {
  const programmingLanguages: SkillItem[] = [
    { name: "Python", icon: devicon("python") },
    { name: "Go", icon: devicon("go") },
    { name: "JavaScript", icon: devicon("javascript") },
    { name: "TypeScript", icon: devicon("typescript") },
    { name: "PHP", icon: devicon("php") },
  ];

  const backendAndNetworking: SkillItem[] = [
    { name: "FastAPI", icon: devicon("fastapi") },
    { name: "Express.js", icon: devicon("express") },
    { name: "REST APIs", lucideIcon: Globe },
    { name: "Docker", icon: devicon("docker") },
    { name: "Microservices", lucideIcon: Boxes },
  ];

  const aiAndAgents: SkillItem[] = [
    { name: "LangChain", lucideIcon: Link2 },
    { name: "LangGraph", lucideIcon: Network },
    { name: "CrewAI", lucideIcon: Users },
    { name: "RAG", lucideIcon: Search },
  ];

  const webDevelopment: SkillItem[] = [
    { name: "HTML", icon: devicon("html5") },
    { name: "CSS", icon: devicon("css3") },
    { name: "Tailwind CSS", icon: devicon("tailwindcss") },
    { name: "React.js", icon: devicon("react") },
    { name: "Next.js", icon: devicon("nextjs") },
    { name: "Vite", icon: devicon("vite") },
  ];

  const databases: SkillItem[] = [
    { name: "PostgreSQL", icon: devicon("postgresql") },
    { name: "MongoDB", icon: devicon("mongodb") },
    { name: "Prisma", icon: devicon("prisma") },
    { name: "Vector Databases", lucideIcon: Database },
  ];

  const dataAnalysis: SkillItem[] = [
    { name: "EDA", lucideIcon: BarChart3 },
    { name: "Data Cleaning", lucideIcon: Filter },
    { name: "Data Wrangling", lucideIcon: SlidersHorizontal },
    { name: "Descriptive Statistics", lucideIcon: Sigma },
  ];

  const tools: SkillItem[] = [
    { name: "Git", icon: devicon("git") },
    { name: "GitHub", icon: devicon("github") },
    { name: "Docker", icon: devicon("docker") },
    { name: "Nginx", icon: devicon("nginx") },
    { name: "Tableau", icon: "https://www.svgrepo.com/show/354428/tableau-icon.svg" },
    { name: "Jupyter Notebook", icon: "https://www.svgrepo.com/show/373718/jupyter.svg" },
  ];

  const sections = [
    { title: "Programming Languages", items: programmingLanguages, delay: 0.3 },
    { title: "Backend & Networking", items: backendAndNetworking, delay: 0.32 },
    { title: "AI/ML & Agent Orchestration", items: aiAndAgents, delay: 0.34 },
    { title: "Web Development", items: webDevelopment, delay: 0.36 },
    { title: "Database Technologies", items: databases, delay: 0.38 },
    { title: "Data Analysis", items: dataAnalysis, delay: 0.4 },
    { title: "Tools", items: tools, delay: 0.42 },
  ];

  return (
    // SKILLS PAGE
    <div className="h-full w-full relative flex flex-col items-start gap-5 overflow-auto">
      <Badge variant="secondary" className="gap-1.5 py-1 md:mt-0 mt-5">
        <LightbulbIcon className="w-4 h-4" />
        My Skills
      </Badge>
      <div className="flex flex-col gap-3">
        <Heading>My Technical Experience/Skills.</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-xs">
            Software Developer at TCS Research working on AI-augmented backend
            systems, RAG pipelines, and multi-agent orchestration with FastAPI,
            Next.js, Docker, and Nginx. Currently pursuing an MCA, with a
            full-stack and data analysis foundation for building intelligent,
            enterprise-ready applications.
          </p>
        </FramerWrapper>
        {sections.map((section) => (
          <FramerWrapper
            key={section.title}
            className="block w-full"
            y={100}
            delay={section.delay}
          >
            <h2 className="gap-2 text-2xl font-poppins text-primary font-semibold flex text_underline relative max-sm:text-sm mb-4">
              {section.title}
            </h2>
            <div className="w-full grid grid-cols-7 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-5 md:gap-4">
              <SkillsFooter items={section.items} />
            </div>
          </FramerWrapper>
        ))}
      </div>
    </div>
  );
};

export default skillPage;
