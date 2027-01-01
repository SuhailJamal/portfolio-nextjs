"use client";
import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "../ui/button";

const HackerBtn = ({ label }: { label: string }) => {
  const [displayText, setDisplayText] = useState(label);
  const [prevLabel, setPrevLabel] = useState(label);
  const charset = "abcdefghijklmnopqrstuvwxyz";

  // Reset the text when the label changes. Adjusting state during render (rather
  // than syncing it from an effect) is the React-recommended pattern.
  if (prevLabel !== label) {
    setPrevLabel(label);
    setDisplayText(label);
  }

  const randomChars = (length: number) => {
    return Array.from(
      { length },
      () => charset[Math.floor(Math.random() * charset.length)]
    ).join("");
  };

  const scramble = async (input: string) => {
    let prefix = "";
    for (let index = 0; index < input.length; index++) {
      await new Promise((resolve) => setTimeout(resolve, 50));
      prefix += input.charAt(index);
      setDisplayText(prefix + randomChars(input.length - prefix.length));
    }
  };

  const startScrambling = () => {
    scramble(label);
    setTimeout(() => console.log("Submitted"), label.length * 50);
  };

  return (
    <a href="/Suhail_JamalCV.pdf" download={"Suhail_JamalCV.pdf"}>
      <Button
        size={"lg"}
        className="text-base px-5 py-6"
        onMouseEnter={startScrambling}
      >
        {" "}
        <Download className="mx-1" />
        {displayText}
      </Button>{" "}
    </a>
  );
};

export default HackerBtn;
