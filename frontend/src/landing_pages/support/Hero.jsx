import React from "react";

function Hero() {
  return (
    <section
      style={{ backgroundColor: "#f6f6f6" }}
      className="w-full bg-[#f6f6f6] pt-[50px] pb-[45px]"
    >
      {/* Uses px-43 to align 100% flush with your Navbar logo and menu icon */}
      <div className="px-43">
        
        {/* Top Row: Support Portal Title & My tickets Button */}
        <div className="flex justify-between items-center mb-[26px]">
          <h1 className="text-[36px] font-semibold text-[#424242] tracking-[-0.01em] leading-tight">
            Support Portal
          </h1>
          <a
            href="/tickets"
            className="bg-[#387ed1] hover:bg-[#2b65ab] text-white text-[15px] font-medium px-[20px] py-[11px] rounded-[3px] leading-none transition-colors"
          >
            My tickets
          </a>
        </div>

        {/* Bottom Row: Full-Width Search Input */}
        <div className="w-full relative">
          {/* Magnifying Glass Icon */}
          <div className="absolute left-[20px] top-1/2 -translate-y-1/2 text-[#666] pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-[18px] h-[18px]"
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
            className="w-full h-[58px] bg-white border border-[#e0e0e0] rounded-[3px] pl-[52px] pr-[20px] text-[16px] font-normal text-[#424242] placeholder:text-[#9b9b9b] placeholder:font-normal focus:outline-none focus:border-[#b0b0b0] transition-colors"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;