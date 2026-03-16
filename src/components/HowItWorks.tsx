"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const SparkleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="currentColor"
    viewBox="0 0 256 256"
    className="text-[#fb8500]"
  >
    <path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z" />
  </svg>
);

const sections = [
  {
    id: "one-prompt",
    navLabel: "One prompt",
    title: "One prompt",
    subtitle: "Whole app. No kidding.",
    description:
      "While others stop at pretty mockups, Rocket delivers the real thing. Describe your vision once and get a full-stack app — backend, database, auth, integrations, and production-grade code. One prompt. Complete application. You own it all.",
    steps: [
      { num: "1.1", text: "Rocket does deep research about your market (seriously)" },
      { num: "1.2", text: "Contextualizes your problem and decides features set" },
      { num: "1.3", text: "Designs optimum user experience and interface (UI/UX)" },
      { num: "1.4", text: "Writes awesome copy that ranks high in SEO" },
      { num: "1.5", text: "Writes high quality code in your choice of framework" },
    ],
    bonusStep: "Rocket adds features that you didn't know you needed!",
    cta: "Try it free — your first app in 60 seconds",
  },
  {
    id: "backend",
    navLabel: "Backend",
    title: "Backend",
    subtitle: "Already ready.",
    description:
      "Your application is already ready and configured to integrate with the backend. Database schemas, authentication, etc. can all be setup on-the-go based on your choice of services.",
    steps: [
      { num: "2.1", text: "Database schemas auto-generated" },
      { num: "2.2", text: "Authentication and security configured" },
      { num: "2.3", text: "API endpoints created automatically" },
      { num: "2.4", text: "Ready for payment gateway and other integrations" },
      { num: "2.5", text: "Cloud infrastructure provisioned" },
    ],
    bonusStep: null,
    cta: "See it in action — no signup needed",
  },
  {
    id: "push-to-production",
    navLabel: "Launch",
    title: "Launch",
    subtitle: "Deploy instantly.",
    description:
      "From idea to live application in minutes, not months. Our deployment pipeline handles everything from code optimization, to server configuration for launching instantly.",
    steps: [
      { num: "3.1", text: "Code optimization and bundling" },
      { num: "3.2", text: "Sync with Github" },
      { num: "3.3", text: "Ready to deploy on Netlify" },
      { num: "3.4", text: "Ready to deploy on your custom domain" },
      { num: "3.5", text: "Mobile apps ready to install in your device" },
    ],
    bonusStep: "You own the code. Clean, functional, and high quality.",
    cta: "Go live today — deploy in one click",
  },
];

const templateCategories = [
  "Landing page",
  "Web app",
  "Brand website",
  "Internal tool",
  "Mobile app",
  "Dashboard",
];

export default function HowItWorks() {
  const [activeSection, setActiveSection] = useState("one-prompt");
  const [activeTemplate, setActiveTemplate] = useState("Landing page");

  return (
    <section className="w-full relative z-[3]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-[80px] max-sm:pb-10 pb-20">
          <div className="flex flex-col flex-1 gap-6 lg:gap-[48px] w-full">
            {/* Hero banner */}
            <div className="rounded-[12px] p-8 max-sm:p-4 lg:p-[64px] flex-1 overflow-hidden relative">
              <img
                alt=""
                className="w-full h-full object-cover absolute inset-0 rounded-[12px]"
                src="/images/how-it-work.webp"
              />
              <div className="relative flex flex-col gap-4 lg:gap-6 z-[1]">
                <div>
                  <h2 className="text-[48px] leading-[120%] max-sm:text-[32px] text-white">
                    How Rocket does it
                  </h2>
                  <h2 className="text-[48px] leading-[120%] max-sm:text-[32px] text-white font-bold">
                    One sentence in{" "}
                    <svg
                      width="32"
                      height="32"
                      fill="none"
                      viewBox="0 0 24 24"
                      className="inline-block"
                    >
                      <path
                        stroke="#ADB5BD"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M19 12H5M14 17l5-5M14 7l5 5"
                      />
                    </svg>{" "}
                    Whole app out
                  </h2>
                </div>
                <p className="text-[16px] leading-[150%] text-white w-full lg:w-6/12 font-medium">
                  Forget endless tutorials. Skip the boilerplate. No coding
                  required- just your imagination. Type it once and get a
                  full-stack app, backend ready, integration ready, launch button
                  waiting.
                </p>
              </div>
            </div>

            {/* Nav + Content */}
            <div className="flex max-lg:flex-col gap-4">
              {/* Sidebar nav */}
              <div className="w-full lg:w-[160px] flex-shrink-0 sticky max-sm:top-[55px] bg-white z-[10] lg:top-[160px] lg:bg-transparent h-fit">
                <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible max-sm:gap-4">
                  {[...sections, { id: "templates", navLabel: "Templates" }].map(
                    (s) => (
                      <div
                        key={s.id}
                        className={`flex items-center gap-2 cursor-pointer py-3 px-2 relative lg:border-b border-dashed border-[var(--color-outline-default)] whitespace-nowrap ${
                          activeSection === s.id ? "opacity-100" : "opacity-30"
                        }`}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          setActiveSection(s.id);
                          document
                            .getElementById(s.id)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        <div className="w-1 h-1 rounded-full bg-[var(--color-heading)] shrink-0" />
                        <p className="text-[16px] leading-[150%] font-semibold grow">
                          {s.navLabel}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Content cards */}
              <div className="flex-1 flex flex-col gap-6 lg:gap-[48px]">
                {sections.map((section) => (
                  <motion.section
                    key={section.id}
                    id={section.id}
                    className="bg-[var(--color-surface-card)] p-8 rounded-lg max-sm:p-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex flex-col gap-8">
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                          <h2 className="text-[32px] leading-[130%] max-sm:text-[24px] font-semibold text-[var(--color-heading)]">
                            {section.title}
                            <br />
                            {section.subtitle}
                          </h2>
                        </div>
                        <div className="border-t border-[var(--color-outline-default)]" />
                        <p className="text-[16px] text-[var(--color-body)] leading-relaxed">
                          {section.description}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2">
                        <p className="text-[14px] leading-[150%] text-[var(--color-body)] uppercase">
                          What Actually Happens:
                        </p>
                        <ul className="flex flex-col">
                          {section.steps.map((step) => (
                            <li
                              key={step.num}
                              className="flex items-center gap-[20px] max-sm:gap-4 relative py-3 border-b border-dashed border-gray-200"
                            >
                              <p className="text-[14px] leading-[150%] text-[var(--color-heading)] min-w-[2.5rem]">
                                {step.num}
                              </p>
                              <div className="flex-1">
                                <p className="text-[14px] leading-[150%] text-[var(--color-heading)]">
                                  {step.text}
                                </p>
                              </div>
                            </li>
                          ))}
                          {section.bonusStep && (
                            <li className="flex items-center gap-[20px] max-sm:gap-4 relative py-3 border-b border-dashed border-gray-200">
                              <p className="text-[14px] leading-[150%] text-[var(--color-heading)] min-w-[2.5rem]">
                                <span className="!text-xs">
                                  <SparkleIcon />
                                </span>
                              </p>
                              <div className="flex-1">
                                <p className="text-[14px] leading-[150%] text-[var(--color-heading)]">
                                  {section.bonusStep}
                                </p>
                              </div>
                            </li>
                          )}
                        </ul>
                      </div>

                      <div className="flex">
                        <button className="relative font-medium flex w-max items-center justify-center cursor-pointer bg-[var(--color-surface-button-default)] text-white hover:bg-[var(--color-surface-button-default-hover)] py-2 px-3 h-[40px] rounded-[10px] rightAnimation">
                          <p className="text-inherit text-[14px] leading-[150%]">
                            {section.cta}
                          </p>
                        </button>
                      </div>
                    </div>
                  </motion.section>
                ))}

                {/* Templates section */}
                <motion.section
                  id="templates"
                  className="bg-[var(--color-surface-card)] p-8 rounded-lg max-sm:p-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <h2 className="text-[32px] leading-[130%] max-sm:text-[24px] font-semibold text-[var(--color-heading)]">
                          Templates
                          <br />
                          Jump start your idea launch.
                        </h2>
                      </div>
                      <div className="border-t border-[var(--color-outline-default)]" />
                      <p className="text-[16px] text-[var(--color-body)] leading-relaxed">
                        Top quality templates curated by our experts. Reduce
                        token consumption by upto 80%.
                      </p>
                    </div>

                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-wrap gap-2">
                          {templateCategories.map((cat) => (
                            <button
                              key={cat}
                              className={`px-2 py-0.5 rounded-[8px] transition-colors bg-white border cursor-pointer ${
                                activeTemplate === cat
                                  ? "text-[var(--color-heading)] border-[var(--color-heading)]/20"
                                  : "border-transparent hover:bg-white text-[var(--color-body)]"
                              }`}
                              onClick={() => setActiveTemplate(cat)}
                            >
                              <p className="text-[12px] leading-[150%]">
                                {cat}
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col gap-4">
                        <div className="relative rounded-[12px] overflow-hidden h-[260px] max-sm:h-[160px]">
                          <img
                            alt={`${activeTemplate} template preview`}
                            className="w-full h-auto object-cover rounded-[12px]"
                            src="/images/template-preview.png"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex">
                      <button className="relative font-medium flex w-max items-center justify-center cursor-pointer bg-[var(--color-surface-button-default)] text-white hover:bg-[var(--color-surface-button-default-hover)] py-2 px-3 h-[40px] rounded-[10px] rightAnimation">
                        <p className="text-inherit text-[14px] leading-[150%]">
                          Explore more templates
                        </p>
                      </button>
                    </div>
                  </div>
                </motion.section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
