import React from "react";

function TextRotator() {
  return (
    <div className="py-4 md:ml-[-39px] rounded-md flex flex-col justify-center items-center overflow-hidden">
      <div className="font-poppins text-base sm:text-2xl [text-wrap:balance] text-gray-700">
        I am a
        <span className="inline-flex ml-2 flex-col h-[calc(theme(fontSize.lg)*theme(lineHeight.tight))] sm:h-[calc(theme(fontSize.3xl)*theme(lineHeight.tight))] overflow-hidden">
          <ul className="block text-left font-rubik text-lg sm:text-3xl leading-tight [&_li]:block animate-text-slide">
            <li className="text-[#2f7df4]">Software Developer at TCS Research</li>
            <li className="text-[#2f7df4]">AI Backend Engineer</li>
            <li className="text-[#2f7df4]">RAG &amp; Multi-Agent Builder</li>
            <li className="text-[#2f7df4]">Next.js &amp; FastAPI Developer</li>
            <li className="text-[#2f7df4]">MCA Student</li>
            <li className="text-[#2f7df4]">Full-Stack Problem Solver</li>
          </ul>
        </span>
      </div>
    </div>
  );
}

export default TextRotator;
