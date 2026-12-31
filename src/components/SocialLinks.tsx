import { cn } from "@/lib/utils";
import { ExternalLink, Linkedin, Mail, Phone } from "lucide-react";
import { buttonVariants } from "./ui/button";
import Link from "next/link";
import FramerWrapper from "./animation/FramerWrapper";

const SocialLinks = () => {
  const links = [
    { name: "Linkedin", link: "https://www.linkedin.com/in/suhailjamal", icon: <Linkedin />, external: true },
    { name: "LeetCode", link: "https://leetcode.com/u/suhail58_sj/", icon: <ExternalLink />, external: true },
    { name: "Email", link: "mailto:suhail58.sj@gmail.com", icon: <Mail />, external: false },
    { name: "Phone", link: "tel:+917006799509", icon: <Phone />, external: false },
  ];
  return (
    <>
      {links.map((itm, indx) => {
        const timing = 0.55 + indx * 0.125;

        return (
          <FramerWrapper key={indx} delay={timing} y={50}>
            <Link
              target={itm.external ? "_blank" : undefined}
              rel={itm.external ? "noopener noreferrer" : undefined}
              aria-label={itm.name}
              href={itm.link}
              className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
            >{itm.icon}</Link>
          </FramerWrapper>
        );
      })}
    </>
  );
};

export default SocialLinks;
