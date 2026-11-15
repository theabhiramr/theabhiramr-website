import React from "react";
import { icons } from "../constants/icons";

const TechBadge = ({ techString }) => {
  const baseClass =
    "font-geist-mono text-accent bg-accent/10 border-accent/20 inline-flex w-fit items-center self-start rounded-full border px-3 py-1 text-[10px] whitespace-nowrap uppercase sm:text-[11px]";

  const tech = icons[techString];
  if (tech) {
    return (
      <a
        href={tech.url}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        {tech.icon} {tech.label}
      </a>
    );
  }
  // Fallback for unknown tech
  return <span className={baseClass}>{techString}</span>;
};

export default TechBadge;
