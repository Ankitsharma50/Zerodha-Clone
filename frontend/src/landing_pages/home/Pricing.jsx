function Pricing() {
  return (
    <div className="max-w-[1100px] mx-auto w-full mt-12 sm:mt-16 lg:mt-20 px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-8">
      {/* Left Part */}
      <div className="w-full lg:w-[340px] xl:w-[400px] shrink-0">
        <p className="pb-3 sm:pb-4 text-xl sm:text-2xl text-[#424242] font-medium leading-[1.6]">
          Unbeatable pricing
        </p>
        <p className="mt-1 mb-5 sm:mb-7 text-sm sm:text-base lg:text-lg font-normal text-[#666] text-balance leading-relaxed">
          We pioneered the concept of discount broking and price transparency in
          India. Flat fees and no hidden charges.
        </p>
        <a
          href="/pricing"
          className="text-sm sm:text-base font-medium text-[#387ed1] hover:text-[#424242]"
        >
          See Pricing&nbsp;&nbsp;<i className="fa-solid fa-arrow-right"></i>
        </a>
      </div>

      {/* Right Part */}
      <div className="w-full lg:flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-4 xl:gap-6 items-center">
        {/* Block 1 */}
        <div className="flex items-center -space-x-2 xl:-space-x-3">
          <img
            src="/assets/HomePage/pricing_eq.svg"
            alt="pricing_img1"
            className="w-[84px] sm:w-[80px] lg:w-[88px] xl:w-[115px] h-auto mix-blend-multiply shrink-0"
          />
          <p className="text-[#424242] text-xs leading-snug mix-blend-multiply">
            Free account
            <br />
            opening
          </p>
        </div>

        {/* Block 2 */}
        <div className="flex items-center -space-x-2 xl:-space-x-3">
          <img
            src="/assets/HomePage/pricing_eq.svg"
            alt="pricing_img2"
            className="w-[84px] sm:w-[80px] lg:w-[88px] xl:w-[115px] h-auto mix-blend-multiply shrink-0"
          />
          <p className="text-[#424242] text-xs leading-snug mix-blend-multiply">
            Free equity delivery
            <br />
            and direct mutual funds
          </p>
        </div>

        {/* Block 3 */}
        <div className="flex items-center -space-x-2 xl:-space-x-3">
          <img
            src="/assets/HomePage/other-trades.svg"
            alt="pricing_img3"
            className="w-[84px] sm:w-[80px] lg:w-[88px] xl:w-[115px] h-auto mix-blend-multiply shrink-0"
          />
          <p className="text-[#424242] text-xs leading-snug mix-blend-multiply">
            Intraday and
            <br />
            F&O
          </p>
        </div>
      </div>
    </div>
  );
}

export default Pricing;