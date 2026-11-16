import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useTypewriter } from "../hooks/useTypewriter";
import { Timeline, TechBadge, TechTile, SocialLinks } from "../components";
import {
  profilePng,
  evbuddyJpeg,
  epiqsolutionsJpeg,
  bmsJpeg,
  drexelJpeg,
  upfPng,
} from "../assets";
import { education } from "../constants/data";
import { fadeUp, stagger, inViewOptions } from "../utils/animations";
import { skills as techSkills } from "../constants/data";
import { IoMdPin } from "react-icons/io";
import { FiExternalLink } from "react-icons/fi";

const skills = [
  "Full Stack Development",
  "Embedded Systems",
  "Cloud Computing",
  "DevOps",
  "CI/CD",
  "Infrastructure as Code (IaC)",
  "Agile",
  "Kanban",
  "Agentic AI",
];
function InlineLink({ href, logo, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group text-muted hover:text-accent primary focus-visible:ring-accent/50 rounded-sm px-2 whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none"
    >
      {logo && (
        <img
          src={logo}
          alt=""
          className="mr-1.5 inline-block h-4 w-4 rounded object-cover align-[-0.2em] transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110 lg:h-5 lg:w-5 lg:align-[-0.25em]"
        />
      )}
      <span className="underline decoration-dotted decoration-1 underline-offset-4">
        {children}
      </span>
      <FiExternalLink
        aria-hidden="true"
        className="ml-1 inline-block h-3 w-3 align-baseline opacity-60 transition-[opacity,transform] group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
function ScrollReveal({ children, className }) {
  const ref = useRef(null);
  const isInView = useInView(ref, inViewOptions);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={shouldReduceMotion ? {} : fadeUp}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const [skipped, setSkipped] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const bioText =
    "I want to use my skills to build impactful, scalable technologies.";
  const { displayText, isTyping } = useTypewriter(bioText, 40, 500);
  const finalText = skipped ? bioText : displayText;

  // Each block gets its own ref so it fades in at its own scroll position
  const bioRef = useRef(null);
  const eduRef = useRef(null);
  const langRef = useRef(null);
  const toolsRef = useRef(null);
  const cloudRef = useRef(null);
  const frameworksRef = useRef(null);
  const skillsRef = useRef(null);

  const bioInView = useInView(bioRef, inViewOptions);
  const eduInView = useInView(eduRef, inViewOptions);
  const langInView = useInView(langRef, inViewOptions);
  const toolsInView = useInView(toolsRef, inViewOptions);
  const cloudInView = useInView(cloudRef, inViewOptions);
  const frameworksInView = useInView(frameworksRef, inViewOptions);
  const skillsInView = useInView(skillsRef, inViewOptions);

  useEffect(() => {
    document.title = "Abhi Ramachandran";
  }, []);

  const motionProps = (inView) =>
    shouldReduceMotion
      ? {}
      : {
          variants: fadeUp,
          initial: "hidden",
          animate: inView ? "visible" : "hidden",
        };

  return (
    <div className="py-12">
      <section className="flex flex-col gap-12 lg:grid lg:grid-cols-12 lg:gap-20">
        {/* LEFT COLUMN */}
        <div className="flex flex-col space-y-6 lg:sticky lg:top-24 lg:col-span-5 lg:h-fit">
          <motion.div
            variants={shouldReduceMotion ? {} : fadeUp}
            initial="hidden"
            animate="visible"
          >
            <div className="relative inline-block">
              <a
                href="https://github.com/theabhiramr"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={profilePng}
                  alt="Abhi Ramachandran"
                  className="border-border h-24 w-24 rounded-2xl border object-cover grayscale-[0.5] transition-all duration-500 hover:grayscale-0 lg:h-36 lg:w-36"
                />
              </a>
              <div className="bg-accent border-background absolute -right-1 -bottom-1 h-5 w-5 rounded-full border-[3px] lg:h-6 lg:w-6 lg:border-4" />
            </div>

            <h1 className="text-content mt-6 text-4xl leading-tight font-bold tracking-tighter lg:mt-8 lg:text-5xl">
              Abhi <br />
              <span className="text-muted"> Ramachandran</span>
            </h1>

            <div className="mt-2 flex items-end space-x-1 text-sm">
              <a
                href="https://maps.google.com/?q=Philadelphia,+PA"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent text-muted flex items-center gap-1 transition-colors duration-300"
              >
                <IoMdPin size={16} />
                <span className="text-sm leading-none">Philadelphia, PA</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? {} : fadeUp}
            initial="hidden"
            animate="visible"
          >
            <SocialLinks
              className="flex flex-wrap items-center gap-2"
              iconSize={16}
              variant="tile"
            />
          </motion.div>

          <div
            className="min-h-[80px] cursor-pointer lg:min-h-[100px]"
            onClick={() => setSkipped(true)}
          >
            <p className="text-content max-w-sm font-mono text-base leading-relaxed lg:text-lg">
              <span className="text-accent font-bold">{">"} </span>
              {finalText}
              <span
                className={`typing-cursor ${isTyping && !skipped ? "typing-pause" : "typing-blink"}`}
              />
            </p>
          </div>

          {/* Skills — stagger each badge individually */}
          <motion.div
            ref={skillsRef}
            variants={shouldReduceMotion ? {} : stagger}
            initial="hidden"
            animate={skillsInView ? "visible" : "hidden"}
            className="flex flex-wrap gap-2 pt-2"
          >
            {skills.map((tag) => (
              <motion.span
                key={tag}
                variants={shouldReduceMotion ? {} : fadeUp}
                className="font-geist-mono text-accent bg-accent/10 border-accent/20 w-fit self-start rounded-full border px-3 py-1 text-[10px] whitespace-nowrap uppercase sm:text-[11px]"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-12 lg:col-span-7 lg:space-y-16">
          {/* Bio paragraphs — stagger each paragraph */}
          <motion.div
            ref={bioRef}
            variants={shouldReduceMotion ? {} : stagger}
            initial="hidden"
            animate={bioInView ? "visible" : "hidden"}
            className="space-y-4 lg:space-y-6"
          >
            <motion.p
              variants={shouldReduceMotion ? {} : fadeUp}
              className="text-muted font-inter text-[15px] leading-relaxed lg:text-lg"
            >
              I am an Honors CS student at{" "}
              <InlineLink href="https://drexel.edu/cci/" logo={drexelJpeg}>
                Drexel University
              </InlineLink>{" "}
              doing concentrations in AI/ML and Computer Systems. I also studied
              abroad at{" "}
              <InlineLink href="https://upf.edu/en/" logo={upfPng}>
                {" "}
                Universitat Pompeu Fabra
              </InlineLink>{" "}
              in Barcelona, which was one of the most incredible experiences of
              my life.{" "}
            </motion.p>
            <motion.p
              variants={shouldReduceMotion ? {} : fadeUp}
              className="text-muted font-inter text-[15px] leading-relaxed lg:text-lg"
            >
              I have worked on bridging the gap between LLMs and their real
              world applications along with building community-driven social
              platforms in my projects. I believe that if there is a better way
              to do something, I can build it. I am also a strong proponent of
              the open-source movement and developing in an ethical and
              responsible manner, especially when it comes to AI.
            </motion.p>
            <motion.p
              variants={shouldReduceMotion ? {} : fadeUp}
              className="text-muted font-inter text-[15px] leading-relaxed lg:text-lg"
            >
              From developing V2V charging systems at{"  "}
              <InlineLink href="https://evbuddy.net" logo={evbuddyJpeg}>
                EV Buddy
              </InlineLink>{" "}
              to streamlining SDR production at{" "}
              <InlineLink
                href="https://epiqsolutions.com/"
                logo={epiqsolutionsJpeg}
              >
                Epiq Solutions
              </InlineLink>{" "}
              and using agentic AI tools to drasticly reduce AWS deployment
              overhead at{" "}
              <InlineLink href="https://www.bms.com" logo={bmsJpeg}>
                Bristol Myers Squibb
              </InlineLink>
              , I thrive in high-stakes engineering environments. I hope to
              continue challenging myself wherever I find myself next.{" "}
            </motion.p>
          </motion.div>

          {/* Education */}
          <div>
            <motion.h4
              ref={eduRef}
              {...motionProps(eduInView)}
              className="text-content lg:text-md mb-6 text-lg font-bold lg:mb-8"
            >
              Education
            </motion.h4>
            <div className="border-border/30 ml-1 border-l pl-3 lg:ml-0 lg:pl-4">
              <Timeline items={education} />
            </div>
          </div>

          {/* Languages + Tools & Frameworks + Cloud & DevOps + AI & Agentic Tools */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            <motion.div ref={langRef} {...motionProps(langInView)}>
              <h4 className="text-content/60 lg:text-md mb-4 text-lg font-bold">
                Programming Languages
              </h4>
              <motion.div
                variants={shouldReduceMotion ? {} : stagger}
                initial="hidden"
                animate={langInView ? "visible" : "hidden"}
                className="flex flex-wrap gap-1.5 lg:gap-2"
              >
                {techSkills.programmingLanguages.map((lang) => (
                  <motion.span
                    key={lang}
                    variants={shouldReduceMotion ? {} : fadeUp}
                  >
                    <TechTile techString={lang} />
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            <motion.div ref={toolsRef} {...motionProps(toolsInView)}>
              <h4 className="text-content/60 lg:text-md mb-4 text-lg font-bold">
                Tools & Frameworks
              </h4>
              <motion.div
                variants={shouldReduceMotion ? {} : stagger}
                initial="hidden"
                animate={toolsInView ? "visible" : "hidden"}
                className="flex flex-wrap gap-1.5 lg:gap-2"
              >
                {techSkills.tools.map((tool) => (
                  <motion.span
                    key={tool}
                    variants={shouldReduceMotion ? {} : fadeUp}
                  >
                    <TechTile techString={tool} />
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            <motion.div ref={cloudRef} {...motionProps(cloudInView)}>
              <h4 className="text-content/60 lg:text-md mb-4 text-lg font-bold">
                Cloud & DevOps
              </h4>
              <motion.div
                variants={shouldReduceMotion ? {} : stagger}
                initial="hidden"
                animate={cloudInView ? "visible" : "hidden"}
                className="flex flex-wrap gap-1.5 lg:gap-2"
              >
                {techSkills.cloudDevOps.map((lang) => (
                  <motion.span
                    key={lang}
                    variants={shouldReduceMotion ? {} : fadeUp}
                  >
                    <TechTile techString={lang} />
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            <motion.div ref={frameworksRef} {...motionProps(frameworksInView)}>
              <h4 className="text-content/60 lg:text-md mb-4 text-lg font-bold">
                AI & Agentic Tools
              </h4>
              <motion.div
                variants={shouldReduceMotion ? {} : stagger}
                initial="hidden"
                animate={frameworksInView ? "visible" : "hidden"}
                className="flex flex-wrap gap-1.5 lg:gap-2"
              >
                {techSkills.aiAgentic.map((tool) => (
                  <motion.span
                    key={tool}
                    variants={shouldReduceMotion ? {} : fadeUp}
                  >
                    <TechTile techString={tool} />
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
