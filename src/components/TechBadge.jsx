import React from "react";
import {
  SiGithub,
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiExpress,
  SiTypescript,
  SiOpenai,
  SiLangchain,
  SiNextdotjs,
  SiExpo,
  SiCloudflare,
  SiPython,
  SiC,
  SiCplusplus,
  SiAssemblyscript,
  SiIntellijidea,
  SiPycharm,
  SiGit,
  SiPytorch,
  SiJupyter,
  SiPandas,
  SiScikitlearn,
  SiHono,
  SiPosthog,
  SiDocker,
  SiClaude,
  SiDatabricks,
  SiDart,
  SiRust,
  SiSwift,
  SiVercel,
  SiJira,
  SiMysql,
  SiLucid,
  SiTensorflow,
  SiNeovim,
} from "react-icons/si";
import { FaNodeJs, FaHtml5, FaFlutter } from "react-icons/fa6";
import { TbBrandCSharp, TbBrandVite } from "react-icons/tb";
import { RiFirebaseFill } from "react-icons/ri";
import { MdCss } from "react-icons/md";
import { FaAws, FaJava, FaRProject, FaMarkdown } from "react-icons/fa";
import { VscVscode, VscMcp } from "react-icons/vsc";

const iconSize = 12;

export const icons = {
  React: {
    url: "https://reactjs.org/",
    icon: <SiReact size={iconSize} className="mr-2" />,
    label: "React",
  },
  "Tailwind CSS": {
    url: "https://tailwindcss.com/",
    icon: <SiTailwindcss size={iconSize} className="mr-2" />,
    label: "Tailwind CSS",
  },
  JavaScript: {
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    icon: <SiJavascript size={iconSize} className="mr-2" />,
    label: "JavaScript",
  },
  Vite: {
    url: "https://vitejs.dev/",
    icon: <TbBrandVite size={iconSize} className="mr-2" />,
    label: "Vite",
  },
  Firebase: {
    url: "https://firebase.google.com/",
    icon: <RiFirebaseFill size={iconSize} className="mr-2" />,
    label: "Firebase",
  },
  "Node.js": {
    url: "https://nodejs.org/",
    icon: <FaNodeJs size={iconSize} className="mr-2" />,
    label: "Node.js",
  },
  Vercel: {
    url: "https://vercel.com/",
    icon: <SiVercel size={iconSize} className="mr-2" />,
    label: "Vercel",
  },
  Tamagui: { url: "https://tamagui.dev/", icon: "", label: "Tamagui" },
  TypeScript: {
    url: "https://www.typescriptlang.org/",
    icon: <SiTypescript size={iconSize} className="mr-2" />,
    label: "TypeScript",
  },
  "OpenAI API": {
    url: "https://openai.com/api/",
    icon: <SiOpenai size={iconSize} className="mr-2" />,
    label: "OpenAI API",
  },
  LangChain: {
    url: "https://python.langchain.com/en/latest/",
    icon: <SiLangchain size={iconSize} className="mr-2" />,
    label: "LangChain",
  },
  NextJS: {
    url: "https://nextjs.org/",
    icon: <SiNextdotjs size={iconSize} className="mr-2" />,
    label: "NextJS",
  },
  CSS: {
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    icon: <MdCss size={iconSize} className="mr-2" />,
    label: "CSS",
  },
  HTML: {
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    icon: <FaHtml5 size={iconSize} className="mr-2" />,
    label: "HTML",
  },
  Expo: {
    url: "https://expo.dev/",
    icon: <SiExpo size={iconSize} className="mr-2" />,
    label: "Expo",
  },
  "Cloudflare Pages": {
    url: "https://www.cloudflare.com/pages/",
    icon: <SiCloudflare size={iconSize} className="mr-2" />,
    label: "Cloudflare Pages",
  },
  "Cloudflare Workers": {
    url: "https://developers.cloudflare.com/workers/",
    icon: <SiCloudflare size={iconSize} className="mr-2" />,
    label: "Cloudflare Workers",
  },
  Hono: {
    url: "https://hono.dev/",
    icon: <SiHono size={iconSize} className="mr-2" />,
    label: "Hono",
  },
  Python: {
    url: "https://www.python.org/",
    icon: <SiPython size={iconSize} className="mr-2" />,
    label: "Python",
  },
  C: {
    url: "https://c-language.org/",
    icon: <SiC size={iconSize} className="mr-2" />,
    label: "C",
  },
  "C++": {
    url: "https://isocpp.org/",
    icon: <SiCplusplus size={iconSize} className="mr-2" />,
    label: "C++",
  },
  Java: {
    url: "https://www.java.com/",
    icon: <FaJava size={iconSize} className="mr-2" />,
    label: "Java",
  },
  "C#": {
    url: "https://learn.microsoft.com/en-us/dotnet/csharp/",
    icon: <TbBrandCSharp size={iconSize} className="mr-2" />,
    label: "C#",
  },
  Makefile: {
    url: "https://www.gnu.org/software/make/",
    icon: "",
    label: "Makefile",
  },
  Assembly: {
    url: "https://en.wikipedia.org/wiki/Assembly_language",
    icon: <SiAssemblyscript size={iconSize} className="mr-2" />,
    label: "Assembly",
  },
  R: {
    url: "https://www.r-project.org/",
    icon: <FaRProject size={iconSize} className="mr-2" />,
    label: "R",
  },
  "VS Code": {
    url: "https://code.visualstudio.com/",
    icon: <VscVscode size={iconSize} className="mr-2" />,
    label: "VS Code",
  },
  IntelliJ: {
    url: "https://www.jetbrains.com/idea/",
    icon: <SiIntellijidea size={iconSize} className="mr-2" />,
    label: "IntelliJ",
  },
  PyCharm: {
    url: "https://www.jetbrains.com/pycharm/",
    icon: <SiPycharm size={iconSize} className="mr-2" />,
    label: "PyCharm",
  },
  Git: {
    url: "https://git-scm.com/",
    icon: <SiGit size={iconSize} className="mr-2" />,
    label: "Git",
  },
  PyTorch: {
    url: "https://pytorch.org/",
    icon: <SiPytorch size={iconSize} className="mr-2" />,
    label: "PyTorch",
  },
  Jupyter: {
    url: "https://jupyter.org/",
    icon: <SiJupyter size={iconSize} className="mr-2" />,
    label: "Jupyter",
  },
  Nativewind: {
    url: "https://nativewind.dev/",
    icon: <SiTailwindcss size={iconSize} className="mr-2" />,
    label: "Nativewind",
  },
  Pandas: {
    url: "https://pandas.pydata.org/",
    icon: <SiPandas size={iconSize} className="mr-2" />,
    label: "Pandas",
  },
  BeautifulSoup: {
    url: "https://www.crummy.com/software/BeautifulSoup/",
    icon: "",
    label: "BeautifulSoup",
  },
  "Scikit-learn": {
    url: "https://scikit-learn.org/",
    icon: <SiScikitlearn size={iconSize} className="mr-2" />,
    label: "Scikit-learn",
  },
  XGBoost: { url: "https://xgboost.ai/", icon: "", label: "XGBoost" },
  "AWS DynamoDB": {
    url: "https://aws.amazon.com/dynamodb/",
    icon: <FaAws size={iconSize} className="mr-2" />,
    label: "AWS DynamoDB",
  },
  "AWS EC2": {
    url: "https://aws.amazon.com/ec2/",
    icon: <FaAws size={iconSize} className="mr-2" />,
    label: "AWS EC2",
  },
  Posthog: {
    url: "https://posthog.com/",
    icon: <SiPosthog size={iconSize} className="mr-2" />,
    label: "Posthog",
  },
  Dockerfile: {
    url: "https://docs.docker.com/engine/reference/builder/",
    icon: <SiDocker size={iconSize} className="mr-2" />,
    label: "Dockerfile",
  },
  Docker: {
    url: "https://www.docker.com/",
    icon: <SiDocker size={iconSize} className="mr-2" />,
    label: "Docker",
  },
  AWS: {
    url: "https://aws.amazon.com/",
    icon: <FaAws size={iconSize} className="mr-2" />,
    label: "AWS",
  },
  "Claude Code": {
    url: "https://claude.ai/code",
    icon: <SiClaude size={iconSize} className="mr-2" />,
    label: "Claude Code",
  },
  MCP: {
    url: "https://modelcontextprotocol.io/",
    icon: <VscMcp size={iconSize} className="mr-2" />,
    label: "MCP",
  },
  Databricks: {
    url: "https://databricks.com/",
    icon: <SiDatabricks size={iconSize} className="mr-2" />,
    label: "Databricks",
  },
  Dart: {
    url: "https://dart.dev/",
    icon: <SiDart size={iconSize} className="mr-2" />,
    label: "Dart",
  },
  Rust: {
    url: "https://www.rust-lang.org/",
    icon: <SiRust size={iconSize} className="mr-2" />,
    label: "Rust",
  },
  Swift: {
    url: "https://developer.apple.com/swift/",
    icon: <SiSwift size={iconSize} className="mr-2" />,
    label: "Swift",
  },
  Markdown: {
    url: "https://www.markdownguide.org/",
    icon: <FaMarkdown size={iconSize} className="mr-2" />,
    label: "Markdown",
  },
  "GitHub Actions": {
    url: "https://github.com/features/actions",
    icon: <SiGithub size={iconSize} className="mr-2" />,
    label: "GitHub Actions",
  },
  Jira: {
    url: "https://www.atlassian.com/software/jira",
    icon: <SiJira size={iconSize} className="mr-2" />,
    label: "Jira",
  },
  Flutter: {
    url: "https://flutter.dev/",
    icon: <FaFlutter size={iconSize} className="mr-2" />,
    label: "Flutter",
  },
  SwiftUI: {
    url: "https://developer.apple.com/xcode/swiftui/",
    icon: <SiSwift size={iconSize} className="mr-2" />,
    label: "SwiftUI",
  },
  SQL: {
    url: "https://www.mysql.com/",
    icon: <SiMysql size={iconSize} className="mr-2" />,
    label: "SQL",
  },
  Lucid: {
    url: "https://lucid.app/",
    icon: <SiLucid size={iconSize} className="mr-2" />,
    label: "Lucid",
  },
  TensorFlow: {
    url: "https://www.tensorflow.org/",
    icon: <SiTensorflow size={iconSize} className="mr-2" />,
    label: "TensorFlow",
  },
  Vim: {
    url: "https://neovim.io/",
    icon: <SiNeovim size={iconSize} className="mr-2" />,
    label: "Vim",
  },
};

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
