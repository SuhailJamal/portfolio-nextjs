import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { GraduationCap } from "lucide-react";

const education = [
  {
    period: "Sep 2025 – Present",
    degree: "Master of Computer Applications (MCA)",
    institution: "University of Jaipur",
    description:
      "Pursuing graduate studies in computer applications while working as a Software Developer at TCS Research, specializing in AI engineering, backend systems, and applied machine learning.",
  },
  {
    period: "2022 – 2025",
    degree: "Bachelor of Science in Information Technology, CGPA 9.04",
    institution: "Lovely Professional University, Phagwara, Punjab",
    description:
      "Built a strong foundation in computer science, data science, and full-stack web development. Independently learned React, Next.js, Node.js, and Express.js to build scalable applications, and gained hands-on experience integrating data-driven and connected systems.",
  },
  {
    period: "2020 – 2021",
    degree: "Higher Secondary (Science), Percentage 78.8",
    institution: "Boys Higher Secondary Brakpora, Anantnag, Jammu and Kashmir",
    description:
      "Completed higher secondary education with a science focus, building the analytical foundation that led to further study in information technology and data science.",
  },
];

const educationPage = () => {
  return (
    // EDUCATION PAGE
    <div className="h-full w-full relative flex flex-col items-start gap-5 overflow-auto">
      <Badge variant="secondary" className="gap-1.5 py-1 md:mt-0 mt-5">
        <GraduationCap className="h-4 w-4" />
        Education
      </Badge>
      <div className="flex flex-col gap-3">
        <Heading>My Education</Heading>
      </div>
      <div className="w-full h-fit flex flex-col gap-3">
        {education.map((item, index) => (
          <div key={index} className="w-full h-fit flex">
            <FramerWrapper
              y={0}
              x={-100}
              delay={0.2 + index * 0.1}
              className="w-1/4 font-rubik flex items-center justify-evenly text-lg max-sm:text-base "
            >
              {item.period}
            </FramerWrapper>
            <FramerWrapper
              y={0}
              x={100}
              delay={0.2 + index * 0.1}
              className="relative w-3/4 border-l-4 border-l-[#3c3c3c] p-4 gap-3 timeline_point "
            >
              <div className="text-2xl font-rubik max-sm:text-sm">
                {item.degree}, <br /> {item.institution}
              </div>
              <p className=" font-poppins text-base w-full text-primary  max-sm:text-xs">
                {item.description}
              </p>
            </FramerWrapper>
          </div>
        ))}
      </div>
    </div>
  );
};

export default educationPage;
