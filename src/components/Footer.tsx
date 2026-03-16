"use client";

import { RocketLogo } from "./Header";
import FooterCTA from "./FooterCTA";

export default function Footer() {
  return (
    <footer className="flex flex-col justify-between pt-[80px] max-w-[1920px] mx-auto overflow-hidden relative max-h-full min-h-[1180px] 2xl:min-h-[1450px] max-sm:min-h-[1100px]">
      {/* Background images */}
      <img
        alt="Footer"
        className="absolute inset-0 w-full h-full max-h-full object-cover object-bottom hidden sm:block"
        src="/images/footer-bg.png"
      />
      <img
        alt="Footer"
        className="absolute inset-0 w-full h-full max-h-full object-cover block sm:hidden"
        src="/images/footer-mobile-bg.png"
      />

      {/* Footer CTA */}
      <FooterCTA />

      {/* Footer bottom */}
      <div className="container relative z-[2]">
        <div className="py-4 flex max-sm:flex-col max-sm:gap-4 justify-center items-center pb-16 max-sm:pb-20 gap-6">
          {/* Mobile logo */}
          <div className="sm:hidden">
            <div className="w-[210px] block mb-4 cursor-pointer">
              <RocketLogo fill="var(--color-onColor-heading)" />
            </div>
          </div>

          <div className="flex justify-center items-center gap-4">
            {/* Social icons */}
            <ul className="flex gap-4 items-center justify-center text-white">
              <li>
                <a
                  href="https://www.youtube.com/@rocketdotnew"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer transition-colors"
                  aria-label="YouTube (opens in new tab)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <path d="M164.44,121.34l-48-32A8,8,0,0,0,104,96v64a8,8,0,0,0,12.44,6.66l48-32a8,8,0,0,0,0-13.32ZM120,145.05V111l25.58,17ZM234.33,69.52a24,24,0,0,0-14.49-16.4C185.56,39.88,131,40,128,40s-57.56-.12-91.84,13.12a24,24,0,0,0-14.49,16.4C19.08,79.5,16,97.74,16,128s3.08,48.5,5.67,58.48a24,24,0,0,0,14.49,16.41C69,215.56,120.4,216,127.34,216h1.32c6.94,0,58.37-.44,91.18-13.11a24,24,0,0,0,14.49-16.41c2.59-10,5.67-28.22,5.67-58.48S236.92,79.5,234.33,69.52Zm-15.49,113a8,8,0,0,1-4.77,5.49c-31.65,12.22-85.48,12-86,12H128c-.54,0-54.33.2-86-12a8,8,0,0,1-4.77-5.49C34.8,173.39,32,156.57,32,128s2.8-45.39,5.16-54.47A8,8,0,0,1,41.93,68c30.52-11.79,81.66-12,85.85-12h.27c.54,0,54.38-.18,86,12a8,8,0,0,1,4.77,5.49C221.2,82.61,224,99.43,224,128S221.2,173.39,218.84,182.47Z" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/rocketdotnew"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer transition-colors"
                  aria-label="Twitter/X (opens in new tab)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <path d="M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29ZM164.39,208,62.57,48h29L193.43,208Z" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://discord.com/invite/rocket-878500942604038215"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer transition-colors"
                  aria-label="Discord (opens in new tab)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <path d="M104,140a12,12,0,1,1-12-12A12,12,0,0,1,104,140Zm60-12a12,12,0,1,0,12,12A12,12,0,0,0,164,128Zm74.45,64.9-67,29.71a16.17,16.17,0,0,1-21.71-9.1l-8.11-22q-6.72.45-13.63.46t-13.63-.46l-8.11,22a16.18,16.18,0,0,1-21.71,9.1l-67-29.71a15.93,15.93,0,0,1-9.06-18.51L38,58A16.07,16.07,0,0,1,51,46.14l36.06-5.93a16.22,16.22,0,0,1,18.26,11.88l3.26,12.84Q118.11,64,128,64t19.4.93l3.26-12.84a16.21,16.21,0,0,1,18.26-11.88L205,46.14A16.07,16.07,0,0,1,218,58l29.53,116.38A15.93,15.93,0,0,1,238.45,192.9ZM232,178.28,202.47,62s0,0-.08,0L166.33,56a.17.17,0,0,0-.17,0l-2.83,11.14c5,.94,10,2.06,14.83,3.42A8,8,0,0,1,176,86.31a8.09,8.09,0,0,1-2.16-.3A172.25,172.25,0,0,0,128,80a172.25,172.25,0,0,0-45.84,6,8,8,0,1,1-4.32-15.4c4.82-1.36,9.78-2.48,14.82-3.42L89.83,56s0,0-.12,0h0L53.61,61.93a.17.17,0,0,0-.09,0L24,178.33,91,208a.23.23,0,0,0,.22,0L98,189.72a173.2,173.2,0,0,1-20.14-4.32A8,8,0,0,1,82.16,170,171.85,171.85,0,0,0,128,176a171.85,171.85,0,0,0,45.84-6,8,8,0,0,1,4.32,15.41A173.2,173.2,0,0,1,158,189.72L164.75,208a.22.22,0,0,0,.21,0Z" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/rocketdotnew"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer transition-colors"
                  aria-label="LinkedIn (opens in new tab)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/rocketdotnew/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer transition-colors"
                  aria-label="Instagram (opens in new tab)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" />
                  </svg>
                </a>
              </li>
            </ul>

            <div className="w-[1px] h-[10px] mx-2 bg-white max-sm:hidden" />

            <div className="flex items-center max-sm:flex-wrap gap-4 justify-center">
              <p className="text-[14px] leading-[150%] text-white/70 absolute left-0 right-0 text-center mx-auto bottom-2">
                &copy; 2026 Rocket USA Inc.
              </p>
              <a
                className="cursor-pointer"
                href="/terms-service"
              >
                <p className="text-[14px] leading-[150%] text-white">
                  Terms
                </p>
              </a>
              <a
                className="cursor-pointer"
                href="/privacy"
              >
                <p className="text-[14px] leading-[150%] text-white">
                  Privacy
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
