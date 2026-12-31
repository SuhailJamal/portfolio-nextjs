/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Code2, type LucideIcon } from "lucide-react";

export interface SkillItem {
  alt?: string;
  img?: any;
  name?: string;
  icon?: string;
  lucideIcon?: LucideIcon;
}

interface MyComponentProps {
  items: SkillItem[];
}

const SkillsFooter: React.FC<MyComponentProps> = ({ items }) => {
  const iconClass = "md:w-12 md:h-12 w-5 h-5 object-contain";

  return (
    <>
      {items &&
        items.map((item, index) => {
          const Icon = item.lucideIcon || Code2;
          return (
            <div
              key={index}
              className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg hover:bg-accent transition-colors"
            >
              {item.icon ? (
                <img src={item.icon} alt={item.name} className={iconClass} />
              ) : (
                <Icon className={`${iconClass} text-[#2f7df4]`} />
              )}

              <span className="md:text-sm text-xs text-center font-medium text-muted-foreground">
                {item.name}
              </span>
            </div>
          );
        })}
    </>
  );
};

export default SkillsFooter;
