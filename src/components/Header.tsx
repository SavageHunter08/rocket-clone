"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const RocketLogo = ({ fill = "var(--color-heading)" }: { fill?: string }) => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 815 217"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="presentation"
  >
    <path
      d="M706.902 22.368H721.254V13.104H706.902V22.368ZM706.902 37.296H722.166V26.784H706.902V37.296ZM726.87 12.816V21.888L724.422 24.048L727.83 27.024V37.584L723.414 42H701.334V8.4H722.454L726.87 12.816ZM732.224 42V8.4H755.456V13.2H737.792V22.416H753.056V27.12H737.792V37.2H755.936V42H732.224ZM768.132 42V13.296H758.34V8.4H783.492V13.296H773.7V42H768.132ZM782.102 42L790.406 8.4H803.462L811.766 42H805.958L804.038 33.84H789.83L787.91 42H782.102ZM790.79 29.424H803.078L799.142 13.008H794.726L790.79 29.424Z"
      fill={fill}
    />
    <path
      d="M201.766 182.169V108.988L217.674 93.083H264.457V109.625H220.224V182.186H201.766V182.169Z"
      fill={fill}
    />
    <path
      d="M275.611 166.583V108.669L291.2 93.083H339.577L355.166 108.669V166.583L339.577 182.169H291.2L275.611 166.583ZM294.07 166.583H336.708V108.669H294.07V166.583Z"
      fill={fill}
    />
    <path
      d="M371.097 166.583V108.669L386.686 93.083H444.612V109.625H389.555V165.627H444.612V182.169H386.686L371.097 166.583Z"
      fill={fill}
    />
    <path
      d="M457.98 182.17V70.8042H476.439V127.93H500.468L521.477 93.0841H542.486L515.906 134.137L543.912 182.187H523.071L501.592 143.852H476.456V182.187H457.998L457.98 182.17Z"
      fill={fill}
    />
    <path
      d="M549.955 166.583V108.669L565.543 93.083H627.932V142.726H568.413V166.281H624.744V182.186H565.543L549.955 166.6V166.583ZM568.413 130.949L611.219 129.355V108.35H568.413V130.949Z"
      fill={fill}
    />
    <path
      d="M644.816 78.7565L663.275 70.8042V96.2549H701.148V112.16H663.275V166.249H701.148V182.153H660.724L644.816 166.249V78.7397V78.7565Z"
      fill={fill}
    />
    <path
      d="M168.05 204.234L142.696 180.209C124.724 163.163 112.29 141.118 106.987 116.943L90.5427 42.1845C90.1569 40.5068 88.7635 39.668 87.3709 39.668C85.9784 39.668 84.6021 40.5068 84.1999 42.1845L67.755 116.96C62.4356 141.136 50.0182 163.18 32.0466 180.226L6.69163 204.25C4.32564 206.784 3 210.122 3 213.595V216.632L67.3019 205.525C73.9301 204.385 80.6593 203.797 87.3546 203.797C94.0499 203.797 100.779 204.385 107.407 205.525L171.708 216.632V213.595C171.708 210.122 170.383 206.784 168.017 204.25L168.05 204.234Z"
      fill={fill}
    />
  </svg>
);

export { RocketLogo };

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`${
          scrolled
            ? "fixed z-[100] top-0 bg-[rgba(255,255,255,0.8)] backdrop-blur-[80px] py-1 w-full min-h-[65px] max-sm:min-h-[55px] inset-x-0 mx-auto"
            : "absolute py-4 min-h-[65px]"
        } top-0 left-0 w-full transition-all duration-400 items-center flex ease-out max-sm:py-4 shrink-0 z-[2] max-lg:px-0 max-sm:z-[10]`}
      >
        <div className="container flex justify-between items-center">
          <div className="w-[30%] max-sm:w-auto">
            <div className="h-8 w-auto block max-sm:w-20 cursor-pointer">
              <Link
                aria-label="logo"
                className="relative block w-[120px] max-sm:w-[100px] h-full"
                href="/"
              >
                <RocketLogo
                  fill={
                    scrolled
                      ? "var(--color-heading)"
                      : "var(--color-onColor-heading)"
                  }
                />
              </Link>
            </div>
          </div>

          <nav
            className={`px-4 py-[9.5px] rounded-[12px] max-sm:hidden ${
              scrolled
                ? "text-heading bg-[rgba(0,0,0,0.05)]"
                : "text-white bg-[rgba(255,255,255,0.1)] backdrop-blur-[80px]"
            }`}
          >
            <ul role="list" className="flex gap-[32px] items-center">
              <li role="listitem">
                <Link
                  className="text-[14px] leading-[150%] opacity-70 hover:opacity-100 font-medium cursor-pointer"
                  href="/pricing"
                >
                  Pricing
                </Link>
              </li>
              <li role="listitem">
                <Link
                  className="text-[14px] leading-[150%] opacity-70 hover:opacity-100 font-medium cursor-pointer"
                  href="/careers"
                >
                  Careers
                </Link>
              </li>
              <li role="listitem" className="relative">
                <button
                  type="button"
                  className="focus:outline-none"
                >
                  <p className="text-[14px] leading-[150%] opacity-70 hover:opacity-100 cursor-pointer flex items-center gap-1 font-medium">
                    Resources
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="1em"
                      height="1em"
                      fill="currentColor"
                      viewBox="0 0 256 256"
                      className="transition-all"
                    >
                      <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
                    </svg>
                  </p>
                </button>
              </li>
            </ul>
          </nav>

          <div className="max-sm:hidden flex items-center gap-3 justify-end w-[30%]">
            <button className="relative font-medium flex w-max items-center justify-center cursor-pointer bg-white text-black hover:bg-gray-100 py-2 px-3 h-[40px] rounded-[10px] rightAnimation">
              <div className="w-full flex items-center justify-center">
                <div className="flex items-center justify-center gap-1">
                  <p className="text-inherit text-[14px] leading-[150%]">
                    Sign in / Sign up
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`relative font-medium items-center justify-center cursor-pointer ${
              scrolled
                ? "bg-[rgba(0,0,0,0.05)] text-heading"
                : "bg-[rgba(255,255,255,0.1)] text-white backdrop-blur-[80px]"
            } w-[28px] h-[28px] rounded-[8px] hidden max-sm:flex rightAnimation`}
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="w-full flex items-center justify-center">
              <div className="flex items-center justify-center gap-1">
                <div className="w-[16px] h-[16px] flex justify-center items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1em"
                    height="1em"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" />
                  </svg>
                </div>
              </div>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[200] bg-white flex flex-col p-6 sm:hidden">
          <div className="flex justify-between items-center mb-8">
            <div className="h-8 w-[100px]">
              <RocketLogo />
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
              </svg>
            </button>
          </div>
          <div className="flex flex-col gap-6">
            <Link href="/pricing" className="text-lg font-medium">Pricing</Link>
            <Link href="/careers" className="text-lg font-medium">Careers</Link>
            <p className="text-lg font-medium">Resources</p>
            <button className="bg-black text-white py-3 px-6 rounded-[10px] font-medium mt-4">
              Sign in / Sign up
            </button>
          </div>
        </div>
      )}

      {/* Spacer when header is fixed */}
      <div className={scrolled ? "h-[88px]" : "h-0"} />
    </>
  );
}
