
import SocialLinks from "@/components/SocialLinks";
import HeroTexts from "@/components/HeroTexts";
import GithubBtn from "@/components/animation/GithubBtn";
import DownLoadResumeBtn from "@/components/DownLoadResumeBtn";
import FramerWrapper from "@/components/animation/FramerWrapper";

export const siteConfig = {
  name: "Suhail Jamal",
  description:
    "Software Developer at TCS Research building AI-augmented backend systems, RAG pipelines, and multi-agent applications with FastAPI, Next.js, Docker, and Nginx.",
};

export default function Home() {
  return (
    <>
      {/* LEFT SIDE  */}
      <FramerWrapper className=" h-full w-auto flex flex-col justify-start gap-4" y={0} x={-100}>
        <HeroTexts />
        <div className="h-fit w-full p-4 flex gap-4">
          <SocialLinks />
        </div>

        <DownLoadResumeBtn />

      </FramerWrapper>
      {/* RIGHT SIDE image  */}


      {/* GITHUB BUTTON  */}
      <GithubBtn/>
      </>
  );
}
