"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqItems = [
  {
    question: "What is Rocket?",
    answer:
      "Rocket is your AI-powered co-pilot for building production-ready, fully-functional apps and websites. Think of it as a Product Manager and Software Engineer in one- turning your plain-language prompts into full apps and websites, complete with backend, integrations, and hosting. No coding required.",
  },
  {
    question: "How's Rocket different from other vibe coding platforms?",
    answer:
      "Most platforms stop at single page mockups or prototypes. Rocket delivers production-ready fully-functional apps- complete with backend, integrations, and hosting. It's not just no-code; it's launch-ready code. It's a total solution.",
  },
  {
    question: "What can I do with Rocket?",
    answer:
      "Anything from landing pages and dashboards to full-stack web and mobile apps. Users have built personal apps and websites, e-commerce sites, CRMs, internal tools, and even enterprise-grade systems- all from prompts in more than 30+ languages so far.",
  },
  {
    question: "What tech stacks does Rocket know?",
    answer:
      "Rocket speaks modern stacks fluently: Flutter, HTML, Next.js, React, Tailwind, and more. Every project is built on proven, scalable technologies you can trust. You can select your stack while building.",
  },
  {
    question: "Who owns the IP and the code?",
    answer:
      "You do. Rocket generates the code for you. You can host it on Rocket, export to GitHub, or download and take it anywhere. Your data, your IP, your choice.",
  },
  {
    question: "Do you offer free plans?",
    answer:
      "Yes. You can start building for free with generous usage limits. Upgrade only when you're ready to scale or need advanced features.",
  },
  {
    question: "Is Rocket only for developers?",
    answer:
      "Nope. Rocket is for anyone with an idea- students, founders, designers, marketers, even enterprises. If you can describe it, Rocket can build it. From a farmer in Brazil to Fortune 100 companies, Rocket is used in 180+ countries.",
  },
  {
    question: "Is Rocket secure and scalable?",
    answer:
      "Yes. Rocket builds on modern, battle-tested frameworks. You get production-grade code with enterprise-level scalability. Rocket is ISO 27001 and SOC-II Compliant.",
  },
  {
    /* Competitor insight: NO competitor addresses AI reliability on homepage — this is a gap to own */
    question: "How reliable is the AI-generated code?",
    answer:
      "Rocket doesn't just generate code — it validates it. Every output goes through automated quality checks, linting, and best-practice enforcement. The code is clean, well-structured, and built on proven frameworks like Next.js, React, and Flutter. You can export to GitHub and continue development with your own team anytime.",
  },
];

function FAQItem({
  item,
  isOpen,
  onToggle,
}: {
  item: { question: string; answer: string };
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div>
      <div
        className="bg-[var(--color-surface-card)] p-5 rounded-[12px] flex justify-between items-center cursor-pointer"
        tabIndex={0}
        role="button"
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        <p className="text-[16px] leading-[150%] font-medium pr-4">
          {item.question}
        </p>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="currentColor"
          viewBox="0 0 256 256"
          className={`shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
        </svg>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-2 bg-[var(--color-surface-card)] rounded-b-[12px] -mt-2">
              <p className="text-[14px] leading-[150%] text-[var(--color-body)]">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full max-w-4xl mx-auto py-[80px] max-sm:py-[40px] relative z-[3]">
      <div className="container flex flex-col gap-16 max-sm:gap-8">
        <motion.div
          className="text-center flex flex-col gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[48px] leading-[120%] max-sm:text-[32px] font-semibold">
            FAQs
          </h2>
          <p className="text-[20px] leading-[140%] max-sm:text-[18px] text-[var(--color-body)]">
            Rocket is super easy to navigate for anyone.
            <br />
            Here are some of our most common questions and answers.
          </p>
        </motion.div>

        <div className="max-w-3xl w-full max-sm:w-full flex flex-col gap-5 mx-auto">
          {faqItems.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </div>

        <div className="flex flex-col gap-5 text-center max-sm:pb-0">
          <div className="flex flex-col gap-2">
            <h3 className="text-[32px] leading-[130%] max-sm:text-[24px] font-medium">
              Still have questions?
            </h3>
            <h4 className="text-[20px] leading-[140%] max-sm:text-[18px]">
              Explore{" "}
              <a
                className="text-[var(--color-link)] hover:underline"
                target="_blank"
                href="https://docs.rocket.new"
              >
                docs
              </a>
              , see{" "}
              <a
                className="text-[var(--color-link)] hover:underline"
                target="_blank"
                href="https://www.youtube.com/@rocketdotnew"
              >
                tutorials
              </a>
              , or join our{" "}
              <a
                className="text-[var(--color-link)] hover:underline"
                target="_blank"
                href="https://discord.com/invite/rocket-878500942604038215"
              >
                Discord community
              </a>
              .
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
}
