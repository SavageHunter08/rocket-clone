"use client";

import { motion } from "framer-motion";

// SVG icon components for social platforms
const DiscordIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" fill="currentColor" viewBox="0 0 256 256" className="text-white">
    <path d="M247.51,174.39,218,58a16.08,16.08,0,0,0-13-11.88l-36.06-5.92a16.22,16.22,0,0,0-18.26,11.88l-.21.85a4,4,0,0,0,3.27,4.93,155.62,155.62,0,0,1,24.41,5.62,8.2,8.2,0,0,1,5.62,9.7,8,8,0,0,1-10.19,5.64,155.4,155.4,0,0,0-90.8-.1,8.22,8.22,0,0,1-10.28-4.81,8,8,0,0,1,5.08-10.33,156.85,156.85,0,0,1,24.72-5.72,4,4,0,0,0,3.27-4.93l-.21-.85A16.21,16.21,0,0,0,87.08,40.21L51,46.13A16.08,16.08,0,0,0,38,58L8.49,174.39a15.94,15.94,0,0,0,9.06,18.51l67,29.71a16.17,16.17,0,0,0,21.71-9.1l3.49-9.45a4,4,0,0,0-3.27-5.35,158.13,158.13,0,0,1-28.63-6.2,8.2,8.2,0,0,1-5.61-9.67,8,8,0,0,1,10.2-5.66,155.59,155.59,0,0,0,91.12,0,8,8,0,0,1,10.19,5.65,8.19,8.19,0,0,1-5.61,9.68,157.84,157.84,0,0,1-28.62,6.2,4,4,0,0,0-3.27,5.35l3.49,9.45a16.18,16.18,0,0,0,21.71,9.1l67-29.71A15.94,15.94,0,0,0,247.51,174.39ZM92,152a12,12,0,1,1,12-12A12,12,0,0,1,92,152Zm72,0a12,12,0,1,1,12-12A12,12,0,0,1,164,152Z" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" fill="currentColor" viewBox="0 0 256 256" className="text-white">
    <path d="M215,219.85a8,8,0,0,1-7,4.15H160a8,8,0,0,1-6.75-3.71l-40.49-63.63L53.92,221.38a8,8,0,0,1-11.84-10.76l61.77-68L41.25,44.3A8,8,0,0,1,48,32H96a8,8,0,0,1,6.75,3.71l40.49,63.63,58.84-64.72a8,8,0,0,1,11.84,10.76l-61.77,67.95,62.6,98.38A8,8,0,0,1,215,219.85Z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" fill="currentColor" viewBox="0 0 256 256" className="text-white">
    <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24ZM96,176a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0ZM88,96a12,12,0,1,1,12-12A12,12,0,0,1,88,96Zm96,80a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140Z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" fill="currentColor" viewBox="0 0 256 256" className="text-white">
    <path d="M234.33,69.52a24,24,0,0,0-14.49-16.4C185.56,39.88,131,40,128,40s-57.56-.12-91.84,13.12a24,24,0,0,0-14.49,16.4C19.08,79.5,16,97.74,16,128s3.08,48.5,5.67,58.48a24,24,0,0,0,14.49,16.41C69,215.56,120.4,216,127.34,216h1.32c6.94,0,58.37-.44,91.18-13.11a24,24,0,0,0,14.49-16.41c2.59-10,5.67-28.22,5.67-58.48S236.92,79.5,234.33,69.52Zm-73.74,65-40,28A8,8,0,0,1,108,156V100a8,8,0,0,1,12.59-6.55l40,28a8,8,0,0,1,0,13.1Z" />
  </svg>
);

const EmailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" fill="currentColor" viewBox="0 0 256 256" className="text-white">
    <path d="M104,152a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H96A8,8,0,0,1,104,152ZM168,32h24a8,8,0,0,0,0-16H160a8,8,0,0,0-8,8V56h16Zm72,84v60a16,16,0,0,1-16,16H136v32a8,8,0,0,1-16,0V192H32a16,16,0,0,1-16-16V116A60.07,60.07,0,0,1,76,56h76v88a8,8,0,0,0,16,0V56h12A60.07,60.07,0,0,1,240,116Zm-120,0a44,44,0,0,0-88,0v60h88Z" />
  </svg>
);

type SocialIcon = "discord" | "x" | "linkedin" | "youtube" | "email";

const socialIcons: Record<SocialIcon, React.FC> = {
  discord: DiscordIcon,
  x: XIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
  email: EmailIcon,
};

interface Testimonial {
  name: string;
  title: string;
  quote: string;
  icon: SocialIcon;
}

const row1Testimonials: Testimonial[] = [
  {
    name: "Erina Nakiri",
    title: "",
    quote: "I must say I'm super impressed with the internal tool feature that does a really good job very professional compared to other AIs",
    icon: "discord",
  },
  {
    name: "Stri-len",
    title: "",
    quote: "I've been using Cursor since day one. By the looks of it, Rocket could be the next Figma. I'm very impressed by the presentation, onboarding, and mostly the phenomenal output. It's nice to see the code tech stack is done as impartially as possible. Well done!",
    icon: "discord",
  },
  {
    name: "Kshitij Mishra",
    title: "GTM Engineer | AI Sales Systems",
    quote: "We had a web design ready for months but deployment was dragging. We tried a mock on Rocket recently, and it honestly blew our minds. It has opened up so many new doors. Would love to stay in the loop with what you\u2019re building!",
    icon: "linkedin",
  },
  {
    name: "CaptainDev",
    title: "",
    quote: "Rocket saved me more time in 10 minutes than my last 3 frameworks combined. Big respect for what you built!",
    icon: "discord",
  },
  {
    name: "Mia Williams",
    title: "@miatravls",
    quote: "I just one shotted a prompt using @rocketdotnew and I can\u2019t put into words how astronomically better it is than any other no code AI tool. Actually made me question why I ever paid for Bolt, Lovable, V0, a0 etc when this tool puts them all to shame. Incredibly impressed, wow.",
    icon: "x",
  },
  {
    name: "T-Bot",
    title: "",
    quote: "Yesterday I gave a try to what you guys have built ... simply magical, beautiful and definitely the best experience I had so far compared to the competitors!!!",
    icon: "discord",
  },
  {
    name: "FaizalKasim",
    title: "@FaizalKasim_UNG",
    quote: "I tested one for the mobile app with my no-code and programming skills and experience. However, the Rocket made it for me perfectly by spending only about 200k tokens. Amazing.",
    icon: "youtube",
  },
  {
    name: "Solopr11",
    title: "",
    quote: "I've been trying out every no-code AI website/app builder you can think of for months, and Rocket is 100x better than anything else.",
    icon: "discord",
  },
  {
    name: "Cris Cafiero",
    title: "@criscafiero",
    quote: "@rocketdotnew - I've tried replit & lovable but rocket's ability to one shot working app is next level",
    icon: "x",
  },
];

const row2Testimonials: Testimonial[] = [
  {
    name: "Vijay Gorfad",
    title: "Founder @RevMax",
    quote: "I've been paid user of lovable for last 4 months to build my idea and mainly for ui inspiration for the user flows. Honestly, I hadn't considered there could be any real competition to Lovable's UIs...until I tried Rocket.new today. Figma design results: 100% accurate- I couldn't believe it. User flows: much more better ui than Lovable. Super impressed.",
    icon: "linkedin",
  },
  {
    name: "Dan Western",
    title: "@westerns1978",
    quote: "@rocketdotnew is one of the best vibe coding apps I've used.",
    icon: "x",
  },
  {
    name: "Lisandro VB",
    title: "Email",
    quote: "It's exciting to use Rocket, because for the first time a startup has understood how to really apply logic from a prompt to create truly functional systems and apps. Rocket is the opportunity to make my dreams come true! Thank you!",
    icon: "email",
  },
  {
    name: "Eban Emmanuel",
    title: "@Eebann",
    quote: "I've built apps with Rocket.new, and let me tell you- it's a game-changer. Its leagues ahead of lovable.dev for turning ideas into reality.",
    icon: "x",
  },
  {
    name: "Paras Chodavadiya",
    title: "CTO | Expert in Tailoring User-Centric IT Solutions",
    quote: "This platform is a game changer for us and for any IT agency.",
    icon: "linkedin",
  },
  {
    name: "Sean Louis Chioco",
    title: "",
    quote: "I cant' imagine in just 1 simple sentence it will generate me an awesome website or an app. The most amazing part here is the psychology of a landing page that sells is also in the web design without me even explaining anything about it.",
    icon: "discord",
  },
  {
    name: "NoCode AI Builders",
    title: "@NoCodeAIBuilders",
    quote: "For me this is the best Nocode AI Builder I have ever used. I built 2 finished apps with it. A user has everything he needs to launch the project.",
    icon: "youtube",
  },
  {
    name: "Spikel1283",
    title: "",
    quote: "I was creating a mockup of a mobile app using v0 for a client. I used the same one shot prompt on v0 and Rocket. Rocket blew it away and more, client was impressed.",
    icon: "discord",
  },
  {
    name: "Naman Sarawagi",
    title: "@NamanSr",
    quote: "\"- @rocketdotnew - I\u2019ve tried replit & lovable but rocket\u2019s ability to one shot working app is next level.\" The OG AI startup from Surat.",
    icon: "x",
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const Icon = socialIcons[testimonial.icon];
  return (
    <div className="bg-blur rounded-[16px] p-6 flex flex-col gap-4 transition-all duration-300 w-[400px] flex-shrink-0 mx-3 relative">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-[12px] overflow-hidden bg-white/20 flex-shrink-0">
          <img
            alt="testimonial avatar"
            width={48}
            height={48}
            className="w-full h-full object-cover"
            src="/images/avatar-placeholder.webp"
          />
        </div>
        <div>
          <p className="text-[16px] leading-[150%] font-semibold text-white">
            {testimonial.name}
          </p>
          {testimonial.title && (
            <p className="text-[14px] leading-[150%] text-white/70">
              {testimonial.title}
            </p>
          )}
        </div>
      </div>
      <p className="text-[14px] leading-[150%] text-white">
        &quot;{testimonial.quote}&quot;
      </p>
      <div className="flex justify-end absolute right-5 top-5 w-6 h-6">
        <Icon />
      </div>
    </div>
  );
}

export default function Testimonials() {
  // Duplicate for seamless loop
  const row1Items = [...row1Testimonials, ...row1Testimonials];
  const row2Items = [...row2Testimonials, ...row2Testimonials];

  return (
    <div className="relative py-[80px] max-sm:py-[40px] overflow-hidden max-w-[1920px] mx-auto">
      {/* Background image */}
      <img
        alt="testimonials"
        className="absolute inset-0 w-full h-full max-h-full object-cover object-right"
        src="/images/testimonials-bg.png"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent z-[1]" />

      <div className="flex flex-col gap-16 max-sm:gap-8 relative z-[2]">
        {/* Header */}
        <motion.div
          className="container mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center">
            {/* Competitor insight: specific numbers beat vague claims — lead with the number */}
            <h2 className="text-[48px] leading-[120%] max-sm:text-[32px] font-semibold text-white mb-4">
              400,000+ creators can&apos;t be wrong
            </h2>
            <p className="text-[20px] leading-[140%] max-sm:text-[18px] text-white">
              Developers, founders, and teams across 180+ countries
              <br />
              ship everything from side projects to enterprise apps with Rocket.
            </p>
          </div>
        </motion.div>

        {/* Marquee rows */}
        <div className="flex flex-col gap-8">
          {/* Row 1 - scrolls left */}
          <div className="overflow-hidden relative">
            <div
              className="flex gap-0 animate-marquee-left"
              style={{ width: `calc(406px * ${row1Items.length})` }}
            >
              {row1Items.map((t, i) => (
                <TestimonialCard key={`row1-${i}`} testimonial={t} />
              ))}
            </div>
          </div>

          {/* Row 2 - scrolls right */}
          <div className="overflow-hidden relative">
            <div
              className="flex gap-0 animate-marquee-right"
              style={{ width: `calc(406px * ${row2Items.length})` }}
            >
              {row2Items.map((t, i) => (
                <TestimonialCard key={`row2-${i}`} testimonial={t} />
              ))}
            </div>
          </div>
        </div>

        {/* CTA button */}
        <div className="flex justify-center">
          <a href="/?unauthenticated=true">
            <button className="relative font-medium flex w-max items-center justify-center cursor-pointer bg-white text-black hover:bg-gray-100 py-2 px-3 h-[40px] rounded-[10px] rightAnimation">
              <div className="w-full flex items-center justify-center">
                <div className="flex items-center justify-center gap-1">
                  <p className="text-inherit text-[14px] leading-[150%]">
                    Join 400K+ creators — start free
                  </p>
                  <span className="w-[20px] h-[20px] arrowAnimate">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="100%"
                      height="100%"
                      fill="currentColor"
                      viewBox="0 0 256 256"
                    >
                      <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                    </svg>
                  </span>
                </div>
              </div>
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}
