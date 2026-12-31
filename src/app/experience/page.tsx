import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Award, Briefcase, Circle } from "lucide-react";

const experience = [
  {
    period: "Jun 2026 – Present",
    role: "Software Developer — TCS Research",
    company: "Tata Consultancy Services",
    highlights: [
      "Served as frontend owner for an internal AI platform, building the user-facing application in Next.js while contributing to backend services built with FastAPI.",
      "Designed and built a Retrieval-Augmented Generation (RAG) pipeline combining vector search, BM25, and a structured knowledge base to power an industrial manufacturing use case.",
      "Built a multi-agent orchestration layer using LangChain and LangGraph to coordinate specialized agents for complex, multi-step industrial queries.",
      "Contributed to deploying the service on an internal enterprise network using Nginx as a reverse proxy, with Docker for containerized, repeatable deployments.",
    ],
  },
  {
    period: "Jan 2026 – Jun 2026",
    role: "Graduate Trainee — TCS Ignite Training",
    company: "Tata Consultancy Services",
    highlights: [
      "Completed foundational training in Python, Java, software testing fundamentals, and Docker, followed by a specialization track in AI Engineering.",
      "Built an AI-driven holiday-planning tracker using CrewAI's multi-agent orchestration framework to help users plan trips interactively.",
      "Contributed to a group capstone project building an AI speech-based soft-skills coaching feature using Microsoft Azure AI Speech Services, enabling real-time voice conversations with an AI agent that returned pronunciation metrics and actionable feedback.",
    ],
  },
];

const certifications = [
  { name: "Azure Fundamentals", issuer: "Microsoft", date: "Sep 2026" },
  {
    name: "Claude Certified Developer Foundations",
    issuer: "Anthropic",
    date: "Sep 2026",
  },
];

const experiencePage = () => {
  return (
    <div className="h-full w-full relative flex flex-col items-start gap-5 overflow-auto">
      <Badge variant="secondary" className="gap-1.5 py-1 md:mt-0 mt-5">
        <Briefcase className="h-4 w-4" />
        Experience
      </Badge>
      <div className="flex flex-col gap-3">
        <Heading>My Experience</Heading>
      </div>

      <div className="w-full h-fit flex flex-col gap-3">
        {experience.map((item, index) => (
          <div key={index} className="w-full h-fit flex">
            <FramerWrapper
              y={0}
              x={-100}
              delay={0.2 + index * 0.1}
              className="w-1/4 font-rubik flex items-center justify-evenly text-lg max-sm:text-base"
            >
              {item.period}
            </FramerWrapper>
            <FramerWrapper
              y={0}
              x={100}
              delay={0.2 + index * 0.1}
              className="relative w-3/4 border-l-4 border-l-[#3c3c3c] p-4 gap-3 timeline_point"
            >
              <div className="text-2xl font-rubik max-sm:text-sm">
                {item.role}, <br /> {item.company}
              </div>
              <ul className="font-poppins text-base w-full text-primary max-sm:text-xs mt-2 flex flex-col gap-2">
                {item.highlights.map((highlight, i) => (
                  <li key={i} className="flex gap-2 items-start">
                    <Circle className="h-2.5 w-2.5 mt-2 shrink-0 fill-current" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </FramerWrapper>
          </div>
        ))}
      </div>

      <FramerWrapper className="block w-full mt-2" y={100} delay={0.35}>
        <h2 className="gap-2 text-3xl font-poppins text-primary font-semibold flex icon_underline relative max-sm:text-2xl">
          <Award className="h-8 w-8" /> Certifications
        </h2>
        <div className="w-full flex flex-wrap gap-4 pt-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="border-2 rounded-lg p-4 flex flex-col gap-1 min-w-[16rem] hover:shadow-md transition-all"
            >
              <span className="font-rubik text-lg max-sm:text-sm">
                {cert.name}
              </span>
              <span className="font-poppins text-sm text-muted-foreground">
                {cert.issuer} · {cert.date}
              </span>
            </div>
          ))}
        </div>
      </FramerWrapper>
    </div>
  );
};

export default experiencePage;
