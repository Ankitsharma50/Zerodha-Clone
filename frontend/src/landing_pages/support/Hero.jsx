import React from "react";

function Hero() {
  return (
    <section
      style={{ backgroundColor: "#f6f6f6" }}
      className="w-full bg-[#f6f6f6] pt-8 pb-8 sm:pt-12 sm:pb-11 lg:pt-[50px] lg:pb-[45px]"
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Support Portal Title & My tickets Button */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-5 sm:mb-[26px]">
          <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold text-[#424242] tracking-[-0.01em] leading-tight">
            Support Portal
          </h1>
          <a
            href="/tickets"
            className="bg-[#387ed1] hover:bg-[#2b65ab] text-white text-xs sm:text-[15px] font-medium px-4 py-2.5 sm:px-[20px] sm:py-[11px] rounded-[3px] leading-none whitespace-nowrap transition-colors"
          >
            My tickets
          </a>
        </div>

        {/* Bottom Row: Full-Width Search Input */}
        <div className="w-full relative">
          {/* Magnifying Glass Icon */}
          <div className="absolute left-3.5 sm:left-[20px] top-1/2 -translate-y-1/2 text-[#666] pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
          </div>

          <input
            type="text"
            placeholder="Eg: How do I open my account, How do i activate F&O..."
            className="w-full h-[46px] sm:h-[54px] lg:h-[58px] bg-white border border-[#e0e0e0] rounded-[3px] pl-11 sm:pl-[52px] pr-3 sm:pr-[20px] text-sm sm:text-[16px] font-normal text-[#424242] placeholder:text-[#9b9b9b] placeholder:font-normal focus:outline-none focus:border-[#b0b0b0] transition-colors"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;