function Benefit() {
  return (
    <div className="w-full py-12 sm:py-16 lg:py-[100px]">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 md:gap-8 px-4 sm:px-6 lg:px-8">
        <div className="w-full md:w-1/2 md:pr-8 lg:pr-[40px] flex flex-col items-center md:items-start text-center md:text-left">
          <img
            src="/assets/SignupPage/acop-benefits.svg"
            alt="Benefits of Cometra"
            className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-[85%] h-auto mb-6 sm:mb-[30px]"
          />
          <h2 className="text-2xl sm:text-3xl text-[#424242] font-medium leading-snug w-full md:w-[90%]">
            Benefits of opening a Cometra demat account
          </h2>
        </div>

        <div className="w-full md:w-1/2 flex flex-col gap-7 sm:gap-9 lg:gap-[45px] md:pl-5">
          <div>
            <h3 className="text-lg sm:text-xl lg:text-[22px] text-[#424242] font-medium mb-2 sm:mb-[12px]">
              Unbeatable pricing
            </h3>
            <p className="text-sm sm:text-base text-[#666] leading-relaxed">
              Zero charges for equity & mutual fund investments. Flat ₹20 fees
              for intraday and F&O trades.
            </p>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl lg:text-[22px] text-[#424242] font-medium mb-2 sm:mb-[12px]">
              Best investing experience
            </h3>
            <p className="text-sm sm:text-base text-[#666] leading-relaxed">
              Simple and intuitive trading platform with an easy-to-understand
              user interface.
            </p>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl lg:text-[22px] text-[#424242] font-medium mb-2 sm:mb-[12px]">
              No spam or gimmicks
            </h3>
            <p className="text-sm sm:text-base text-[#666] leading-relaxed">
              Committed to transparency — no gimmicks, spam, "gamification", or
              intrusive push notifications.
            </p>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl lg:text-[22px] text-[#424242] font-medium mb-2 sm:mb-[12px]">
              The Cometra universe
            </h3>
            <p className="text-sm sm:text-base text-[#666] leading-relaxed">
              More than just an app — gain free access to the entire ecosystem
              of our partner products.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Benefit;