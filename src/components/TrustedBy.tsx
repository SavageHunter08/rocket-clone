"use client";

export default function TrustedBy() {
  return (
    <div className="py-[80px] max-sm:py-[40px] max-w-[1920px] mx-auto">
      <div className="relative z-[2]">
        <div className="text-center flex flex-col max-sm:gap-4">
          <div className="container">
            <h2 className="text-[24px] leading-[140%] max-sm:text-[20px] font-semibold w-[600px] mx-auto max-sm:w-full text-[var(--color-heading)]">
              Trusted by 1M+ users in 180+ countries
            </h2>
          </div>
          <div className="marquee-container overflow-hidden mt-8">
            <div className="marquee-content">
              {[...Array(4)].map((_, i) => (
                <img
                  key={i}
                  alt=""
                  width={2500}
                  height={140}
                  className="object-contain"
                  src="/images/company-logos.webp"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
