import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import ProjectCards from "@/components/ProjectsCard";
import { Badge } from "@/components/ui/badge";
import { Layers } from "lucide-react";

const projectsPage = () => {
  // PROJECTS DATA
  const Projects = [
    {
      title: "Internal AI Platform — TCS Research",
      description: `Frontend owner for an internal AI platform built with Next.js and FastAPI, featuring a RAG pipeline that combines vector search, BM25, and a structured knowledge base for industrial manufacturing queries, plus a LangChain/LangGraph multi-agent orchestration layer deployed with Docker and Nginx.`,
      tags: ["Next.js", "FastAPI", "RAG", "LangGraph", "Docker", "Nginx"],
      link: "",
    },
    {
      title: "AI Holiday Planning Tracker",
      description: `An AI-driven trip planning application built during TCS Ignite training using CrewAI's multi-agent orchestration framework to help users plan trips interactively.`,
      tags: ["Python", "CrewAI", "Multi-Agent"],
      link: "",
    },
    {
      title: "AI Soft-Skills Coach",
      description: `Group capstone project featuring an AI speech-based soft-skills coach powered by Microsoft Azure AI Speech Services, enabling real-time voice conversations with an AI agent that returns pronunciation metrics and actionable feedback.`,
      tags: ["Azure AI Speech", "Python", "AI Agent"],
      link: "",
    },
    {
      title: "Funder - Empowering Crowdfunding for Meaningful Causes",
      description: `Funder is a seamless crowdfunding platform where individuals can raise money for causes that matter. Users can create campaigns and receive donations (dummy). Built with NextAuth authentication, Prisma, and MongoDB, with dynamic user profiles and real-time donation updates supporting 100+ users.`,
      tags: ["Next.js", "Prisma", "MongoDB", "Tailwind CSS"],
      link: "https://github.com/SuhailJamal/funder",
    },
    {
      title: "News MERN - A Dynamic Full-Stack News Platform",
      description: `News MERN is a full-stack news platform that delivers real-time news. Users can explore various news topics such as politics, entertainment etc. while staying informed about global events.`,
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
      link: "https://github.com/SuhailJamal/news-MERN",
    },
    {
      title: "House Price Prediction Model",
      description: `This machine learning model predicts house prices based on various factors such as location, square footage, and amenities. Leveraging regression techniques, it provides accurate price estimations to assist buyers and sellers in making informed real estate decisions.`,
      tags: ["Python", "Scikit-Learn", "Regression", "Data Science"],
      link: "https://github.com/SuhailJamal/Python_House_Prediction",
    },
  ];

  return (
    // PROJECT PAGE
    <div className="h-full w-full relative flex flex-col items-start gap-5 overflow-auto">
      <Badge variant="secondary" className="gap-1.5 py-1 md:mt-0 mt-5">
        <Layers className="h-4 w-4" />
        Projects
      </Badge>
      <div className="flex flex-col gap-3">
        <Heading>My Projects</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-lg w-full text-primary max-sm:text-xs">
            I love building innovative projects. Here, you will find a curated
            collection of my work in AI engineering, agent orchestration, web
            development, and data science. Each project reflects my passion for
            problem-solving, creativity, and continuous learning.
          </p>
        </FramerWrapper>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-3">
        {Projects.map((val, indx) => {
          return <ProjectCards key={indx} value={val} num={indx} />;
        })}
      </div>
    </div>
  );
};

export default projectsPage;
