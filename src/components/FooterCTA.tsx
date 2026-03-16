"use client";

export default function FooterCTA() {
  return (
    <div className="container relative z-[2]">
      <div className="flex flex-col gap-8 w-full">
        <div className="flex flex-col grow gap-2 text-center max-sm:px-4">
          {/* Competitor insight: address code ownership — a gap no competitor fills on their homepage */}
          <h2 className="text-[48px] leading-[120%] max-sm:text-[32px] font-semibold text-white">
            Launch your next idea — you own every line of code
          </h2>
          <p className="text-[18px] leading-[150%] text-white">
            Production-ready apps and websites in minutes, not months. Export to GitHub anytime.
          </p>
        </div>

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
                      aria-label="prompt"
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
  );
}
