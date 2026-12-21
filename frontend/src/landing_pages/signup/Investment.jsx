function Investment() {
  return (
    <div className="w-full my-8 sm:my-12 lg:my-[60px] py-10 sm:py-14 lg:py-[60px]">
      <h2 className="text-xl sm:text-2xl text-[#424242] font-medium text-center px-4 mb-8 sm:mb-12 lg:mb-[60px]">
        Investment options with Cometra demat account
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-y-8 sm:gap-y-10 lg:gap-y-[50px] gap-x-8 lg:gap-x-[40px] px-4 sm:px-6 lg:px-[40px] mb-6 sm:mb-10 lg:mb-[50px]">
        <div className="flex items-center gap-4 sm:gap-6 lg:gap-[30px]">
          <div className="w-[72px] sm:w-[96px] lg:w-[120px] flex-shrink-0 flex justify-center">
            <img
              src="/assets/SignupPage/stocks-acop.svg"
              alt="Stocks icon"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl text-[#424242] font-medium mb-1 sm:mb-[8px]">
              Stocks
            </h3>
            <p className="text-sm sm:text-[15px] text-[#666] leading-relaxed">
              Invest in all exchange-listed{" "}
              <br className="hidden lg:inline" />
              securities
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 lg:gap-[30px]">
          <div className="w-[72px] sm:w-[96px] lg:w-[120px] flex-shrink-0 flex justify-center">
            <img
              src="/assets/SignupPage/mf-acop.svg"
              alt="Mutual funds icon"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl text-[#424242] font-medium mb-1 sm:mb-[8px]">
              Mutual funds
            </h3>
            <p className="text-sm sm:text-[15px] text-[#666] leading-relaxed">
              Invest in commission-free direct{" "}
              <br className="hidden lg:inline" />
              mutual funds
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 lg:gap-[30px]">
          <div className="w-[72px] sm:w-[96px] lg:w-[120px] flex-shrink-0 flex justify-center">
            <img
              src="/assets/SignupPage/ipo-acop.svg"
              alt="IPO icon"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl text-[#424242] font-medium mb-1 sm:mb-[8px]">
              IPO
            </h3>
            <p className="text-sm sm:text-[15px] text-[#666] leading-relaxed">
              Apply to the latest IPOs instantly{" "}
              <br className="hidden lg:inline" />
              via UPI
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 lg:gap-[30px]">
          <div className="w-[72px] sm:w-[96px] lg:w-[120px] flex-shrink-0 flex justify-center">
            <img
              src="/assets/SignupPage/fo-acop.svg"
              alt="Futures & options icon"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl text-[#424242] font-medium mb-1 sm:mb-[8px]">
              Futures & options
            </h3>
            <p className="text-sm sm:text-[15px] text-[#666] leading-relaxed">
              Hedge and mitigate market risk{" "}
              <br className="hidden lg:inline" />
              through simplified F&O trading
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Investment;