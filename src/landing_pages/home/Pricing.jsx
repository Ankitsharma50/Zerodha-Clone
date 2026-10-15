function Pricing() {
  return (
    <div className="max-w-[1100px] mx-auto h-43 w-full mt-15 px-5 flex items-center justify-between">
      
      {/* Left Part */}
      <div>
        <div className="w-108 h-40 px-1">
          <p className="pb-4 text-xl text-[#424242] font-medium leading-[1.6]">
            Unbeatable pricing
          </p>
          <p className="mt-1.25 mb-8 text-xl font-normal text-[#666] text-balance">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="/pricing" className="text-base font-medium text-[#387ed1] hover:text-[#424242]">
            See Pricing&nbsp;&nbsp;<i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>

      {/* Right Part */}
      <div className="flex justify-center items-center gap-x-12">
        
        {/* Block 1 */}
        <div className="flex items-center -space-x-3 shrink-0">
          <img
            src="/assets/HomePage/pricing_eq.svg"
            alt="/pricing_img1"
            className="w-[120px] h-auto mix-blend-multiply shrink-0"
          />
          <p className="text-[#424242] text-xs w-[110px] leading-snug mix-blend-multiply">
            Free account
            <br />
            opening
          </p>
        </div>

        {/* Block 2 */}
        <div className="flex items-center -space-x-3 shrink-0">
          <img
            src="/assets/HomePage/pricing_eq.svg"
            alt="/pricing_img2"
            className="w-[120px] h-auto mix-blend-multiply shrink-0"
          />
          <p className="text-[#424242] text-xs w-[120px] leading-snug mix-blend-multiply">
            Free equity delivery
            <br />
            and direct mutual funds
          </p>
        </div>

        {/* Block 3 */}
        <div className="flex items-center -space-x-3 shrink-0">
          <img
            src="/assets/HomePage/other-trades.svg"
            alt="/pricing_img3"
            className="w-[120px] h-auto mix-blend-multiply shrink-0"
          />
          <p className="text-[#424242] text-xs w-[110px] leading-snug mix-blend-multiply">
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