"use client";

import { useState, useEffect } from "react";

const rotatingWords = [
  "mobile app.",
  "landing page.",
  "web app.",
  "dashboard.",
  "website.",
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const word = rotatingWords[wordIndex];
    let charIndex = 0;
    setIsTyping(true);
    setDisplayText("");

    const typeInterval = setInterval(() => {
      if (charIndex <= word.length) {
        setDisplayText(word.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
        setTimeout(() => {
          setWordIndex((prev) => (prev + 1) % rotatingWords.length);
        }, 2000);
      }
    }, 80);

    return () => clearInterval(typeInterval);
  }, [wordIndex]);

  return (
    <section className="min-h-[108vh] max-w-[1920px] mx-auto max-sm:min-h-[auto] flex flex-col w-full relative pb-8 justify-center">
      {/* Background image */}
      <img
        alt="Rocket homepage"
        className="absolute inset-0 w-full h-[120%] max-h-full object-cover object-bottom"
        src="/images/hero.png"
        style={{ zIndex: 0 }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20" style={{ zIndex: 0 }} />

      <div className="my-auto w-full relative z-[1]">
        <div className="justify-center items-center w-full max-sm:mt-[50px] relative my-[42px] pt-[88px]">
          <div className="flex flex-col gap-[40px] max-sm:gap-[40px] container">
            <div className="flex flex-col gap-8 w-full overflow-hidden">
              <div className="flex flex-col grow gap-2 text-center">
                {/* Announcement banner */}
                <a
                  target="_blank"
                  className="group w-max px-3 max-sm:px-2 py-2 rounded-[12px] mx-auto text-[#000] bg-[rgba(244,199,242,20%)] hover:bg-[#F4C7F2] hover:shadow-2xl transition-all duration-100 backdrop-blur-[80px] flex gap-1 items-center mb-8"
                  href="/blog/rocket-on-mobile"
                >
                  <div className="bg-[#F4C7F2] px-2 py-0.5 rounded-xl group-hover:bg-[#fff] transition-all duration-100 mr-1">
                    <p className="text-[12px] leading-[150%]">New</p>
                  </div>
                  <p className="text-[14px] leading-[150%] font-medium text-[#fff] group-hover:text-black max-sm:text-[10px]">
                    Rocket Mobile for iPhone is here
                  </p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                    className="text-white group-hover:text-black"
                  >
                    <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                  </svg>
                </a>

                {/* Main heading */}
                {/* Competitor insight: 4/5 use "Build" — we differentiate with "Launch" + outcome focus */}
                <div className="w-7/12 mx-auto max-sm:w-full flex flex-col gap-2">
                  <h1 className="text-[48px] leading-[120%] max-sm:text-[32px] text-white font-semibold">
                    Describe It. Launch It. Own It.
                  </h1>
                </div>

                {/* Subtitle with rotating text */}
                <div className="text-white w-[620px] overflow-hidden max-sm:w-full mx-auto flex flex-col gap-1 justify-center">
                  {/* Competitor insight: emphasize full-stack, not just UI — addresses "only frontend" objection */}
                  <div className="flex flex-wrap justify-center">
                    <h2 className="text-[20px] leading-[140%] max-sm:text-[18px] text-white">
                      Ship a full-stack{" "}
                    </h2>
                    <div className="relative overflow-hidden text-left w-[150px] ml-1 max-sm:h-[25px]">
                      <h2 className="text-[20px] leading-[140%] max-sm:text-[18px] underline underline-offset-1 text-white font-medium">
                        {displayText}
                        <span className={isTyping ? "animate-pulse" : "animate-pulse"}>|</span>
                      </h2>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat input */}
              <form className="w-full max-sm:px-5">
                <div className="flex flex-col gap-4 max-w-[766px] w-full mx-auto">
                  <div className="flex flex-col gap-2 w-full flex-shrink-0 relative">
                    <div className="relative w-full">
                      <div className="w-full flex flex-col mx-auto overflow-hidden relative border border-[var(--color-outline-default)] rounded-[24px] shadow-chat bg-white">
                        <div className="relative grow h-full max-sm:overflow-auto">
                          <textarea
                            name="prompt"
                            rows={4}
                            className="block text-[var(--color-heading)] relative z-[1] resize-none overflow-auto py-5 pb-0 px-5 w-full max-h-[250px] min-h-[80px] bg-transparent text-[14px] placeholder:text-[14px] focus:outline-none leading-[150%] placeholder:text-[var(--color-heading)] placeholder:opacity-50"
                            placeholder="Ask me anything..."
                            autoFocus
                          />
                        </div>
                        <div className="px-5 pb-3 pt-3 flex w-full justify-between relative z-[1]">
                          <div className="flex gap-2">
                            <button
                              className="relative font-medium flex items-center justify-center cursor-pointer text-[var(--color-body)] hover:bg-gray-100 w-[28px] h-[28px] rounded-full rightAnimation"
                              type="button"
                              aria-label="Add attachment"
                            >
                              <div className="w-[16px] h-[16px] flex justify-center items-center">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="1em"
                                  height="1em"
                                  fill="currentColor"
                                  viewBox="0 0 256 256"
                                >
                                  <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" />
                                </svg>
                              </div>
                            </button>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <button
                              className="relative font-medium flex items-center justify-center cursor-pointer bg-[var(--color-surface-button-default)] text-white hover:bg-[var(--color-surface-button-default-hover)] disabled:bg-gray-200 disabled:hover:bg-gray-200 w-[28px] h-[28px] rounded-full disabled:text-gray-400 disabled:cursor-not-allowed rightAnimation"
                              disabled
                              type="submit"
                              aria-label="Submit prompt"
                            >
                              <div className="w-[16px] h-[16px] flex justify-center items-center">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="1em"
                                  height="1em"
                                  fill="currentColor"
                                  viewBox="0 0 256 256"
                                >
                                  <path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z" />
                                </svg>
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
