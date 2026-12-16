/**
 * @file Contains the data for the portfolio website, including skills, work experience, projects, and education.
 * @author Abhi Ramachandran
 * @version 2.4.0
 * */
import {
  epiqsolutionsJpeg,
  evbuddyJpeg,
  bmsJpeg,
  drexelJpeg,
  upfPng,
  hhsPng,
} from "../assets";

import Logo from "../assets/brand/logo.svg?react";
import VeredaLogo from "../assets/projects/vereda/logo.svg?react";

const shotFiles = import.meta.glob("../assets/projects/*/*.webp", {
  eager: true,
  import: "default",
});

/**
 * @function screenshotsFor
 * @description Retrieves and formats screenshot data for a given project name and label.
 * @param {string} name - The name of the project to filter screenshots for.
 * @param {string} label - The label to use for the alt text of the screenshots.
 * @returns {Array<Object>} An array of objects containing the src and alt text for each screenshot.
 */
const screenshotsFor = (name, label) =>
  Object.entries(shotFiles)
    .filter(([path]) => path.includes(`/projects/${name}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, src], i) => ({ src, alt: `${label} screenshot ${i + 1}` }));

const skills = {
  programmingLanguages: [
    "Python",
    "C",
    "C++",
    "Java",
    "C#",
    "JavaScript",
    "TypeScript",
    "R",
    "Dart",
    "Rust",
    "Swift",
    "SQL",
  ],
  tools: [
    "Git",
    "Vim",
    "Node.js",
    "React",
    "Expo",
    "Jupyter",
    "Makefile",
    "Flutter",
    "SwiftUI",
  ],
  cloudDevOps: [
    "AWS",
    "Cloudflare Workers",
    "Docker",
    "Databricks",
    "GitHub Actions",
  ],
  aiAgentic: [
    "Claude Code",
    "Markdown",
    "MCP",
    "PyTorch",
    "OpenAI API",
    "LangChain",
    "TensorFlow",
  ],
};
const workExperience = [
  {
    title: "Cloud Developer Co-op",
    org: "Bristol Myers Squibb",
    dates: "Apr 2026 - Sep 2026",
    location: "Princeton, NJ",
    image: bmsJpeg,
    content: [
      "Built a GitHub template repo (Python, CloudFormation, Databricks JWT auth) that automates AWS Fargate/ALB deployment; adopted by 75+ projects, cutting new-service setup from 4 weeks to 4 days.",
      "Architected a Lambda pipeline that classifies SQS alerts from 500+ AWS accounts, routing informational alerts to a dashboard and critical alerts to an SES digest, reducing email alert volume by 80%.",
      "Built an AI onboarding assistant backed by an MCP server on Amazon Bedrock AgentCore, running RAG over internal Confluence docs; used by 100+ new hires to answer cloud operations questions.",
      "Built a Claude skill that converts requirements documentation into Jira epics and user stories, adopted across 20+ projects and replacing 40+ hours of manual ticket writing per project.",
    ],
    links: [{ label: "Organization", href: "https://www.bms.com" }],
  },
  {
    title: "Software Development Engineering Co-op",
    org: "Epiq Solutions",
    dates: "Apr 2024 - Sep 2024",
    location: "Mount Airy, MD",
    image: epiqsolutionsJpeg,
    content: [
      "Built unified VITA49 packet parser libraries in Python for 32-bit SDR architectures using TDD, improving production testing efficiency by 20%.",
      "Built Python libraries that automate manual SDR test procedures via JSON control interfaces, cutting per-unit test time by 15%.",
      "Developed PyQt/Matplotlib test-station UIs on Linux machines used to validate 200+ SDR modules for phase noise and power distribution.",
    ],
    links: [{ label: "Organization", href: "https://epiqsolutions.com" }],
  },
  {
    title: "Software Development Intern",
    org: "EV Buddy, Inc.",
    image: evbuddyJpeg,
    location: "Edison, NJ",
    dates: "Jun 2023 - Sep 2023",
    content: [
      "Wrote C++/Python tools to parse sniffed EV charging traffic, used by the hardware team to debug CCS and CHAdeMO handshakes.",
      "Wrote technical specifications for a vehicle-to-vehicle charging system based on CCS and CHAdeMO protocol research, defining the prototype’s architecture.",
      "Built an OpenEVSE/Arduino prototype that communicates over EV CAN and RS485 busses.",
    ],
    links: [{ label: "Organization", href: "https://evbuddy.net" }],
  },
];

const projects = [
  {
    title: "Vereda",
    logo: VeredaLogo,
    org: "Drexel School of Computing and Information Sciences, Senior Design Project",
    dates: "Sep 2026 - Present",
    content:
      "A relationship-intelligence platform that turns unstructured data from business cards, email threads, and local news into ranked networking leads via LLM entity extraction and RAG semantic search over PostgreSQL vector embeddings.",
    technologies: ["JavaScript", "LangChain", "AWS", "PostgreSQL"],
    links: [
      {
        label: "Visit",
        href: "https://seniorproject.cci.drexel.edu/project/d6ace2ca-f020-484c-b2ac-110690a1f356/",
      },
    ],
  },
  {
    title: "Portfolio Website",
    logo: Logo,
    dates: "Ongoing",
    content:
      "An interactive and user-friendly portfolio website inspired by websites like Linear, GitHub and Vercel. Built with React, Vite and Tailwind CSS, and deployed on Cloudflare Workers.",
    technologies: [
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Vite",
      "Cloudflare Workers",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/theabhiramr/theabhiramr-website",
      },
      { label: "Visit", href: "https://theabhiramr.dev/" },
    ],
  },

  {
    title: "Janata",
    screenshots: screenshotsFor("janata", "Janata"),
    org: "Chinmaya Mission",
    dates: "Aug 2025 - Aug 2026",
    content:
      "A cross-platform social app (Expo, React Native, Cloudflare Workers) for Chinmaya Mission's youth wing using Claude Code-driven agentic workflows, helping members discover events, volunteer opportunities, and connect through community boards.",

    technologies: [
      "Node.js",
      "React",
      "Expo",
      "Nativewind",
      "Cloudflare Workers",
      "Hono",
      "Posthog",
    ],
    additional: "This app has officially merged with the Chinmaya Mission app",
    links: [
      { label: "GitHub", href: "https://github.com/Project-Janata/Janata" },
      { label: "Visit", href: "https://chinmayajanata.org" },
    ],
  },
  {
    title: "CrashMath",
    screenshots: screenshotsFor("crashmath", "CrashMath"),
    org: "Drexel School of Computing and Information Sciences",
    dates: "Jan 2023 - Jun 2023",
    content:
      "A gamified calculus learning platform that leverages intelligent tutoring chatbot to provide personalized problem-solving assistance.",
    technologies: ["JavaScript", "CSS", "HTML", "Firebase", "OpenAI API"],
    additional:
      "Unfortunately, the backend of this app is no longer functional.",
    links: [
      { label: "GitHub", href: "https://github.com/theabhiramr/crashmath" },
      { label: "Visit", href: "https://crashmath-16dc6.web.app/" },
    ],
  },
];

const education = [
  {
    title: "B.S. in Computer Science",
    org: "Drexel University",
    location: "Philadelphia, PA",
    dates: "Sep 2022 - Present",
    image: drexelJpeg,
    meta: [
      { label: "Minor", value: "Business Analytics" },
      {
        label: "Honors",
        value:
          "Dean's List (2022), Pennoni Honors Program, A.J. Drexel Scholarship",
      },
      {
        label: "Activities",
        value: "Drexel Young Democratic Socialists of America",
      },
    ],
    links: [{ label: "Organization", href: "https://drexel.edu/cs" }],
  },
  {
    title: "International Exchange — Engineering",
    org: "Universitat Pompeu Fabra",
    location: "Barcelona, Spain",
    dates: "Jan 2025 - Mar 2025",
    image: upfPng,
    meta: [{ label: "Activities", value: "Erasmus Student Network" }],
    links: [
      { label: "Organization", href: "https://www.upf.edu/web/incoming" },
    ],
  },
  {
    title: "High School Diploma",
    org: "Hightstown High School",
    location: "Hightstown, NJ",
    dates: "Sep 2018 - Jun 2022",
    image: hhsPng,
    meta: [
      {
        label: "Honors",
        value: "Math Honors Society, Honor Roll, AP Capstone Diploma",
      },
      { label: "Activities", value: "Robotics, SAATHH, DECA, Track & Field" },
    ],
    links: [{ label: "Organization", href: "https://www.ewrsd.org/o/hhs" }],
  },
];

export { skills, workExperience, projects, education };
