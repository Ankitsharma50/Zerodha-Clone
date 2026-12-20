function Hero() {
  return (
    <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-12 sm:py-16 lg:py-24">
        <h2 className="text-2xl sm:text-[1.75rem] text-[#424242] text-center font-medium mb-2 sm:mb-3">
          Charges
        </h2>
        <p className="text-base sm:text-xl text-[#9b9b9b] text-center font-normal">
          List of all charges and taxes
        </p>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-x-8">
        <div>
          <div className="flex justify-center">
            <img
              src="/assets/PricingPage/pricing-eq.svg"
              alt="pricing_img1"
              className="w-[180px] sm:w-[220px] lg:w-[250px] h-auto"
            />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] text-[#424242] leading-[1.4] sm:leading-[1.6] font-medium mb-2 sm:mb-4 text-center">
              Free equity delivery
            </h3>
            <p className="text-sm sm:text-base text-[#9b9b9b] leading-[1.7] text-center max-w-xs mx-auto">
              All equity delivery investments (NSE, BSE), are absolutely free —
              ₹ 0 brokerage.
            </p>
          </div>
        </div>

        <div>
          <div className="flex justify-center">
            <img
              src="/assets/PricingPage/other-trades.svg"
              alt="pricing_img2"
              className="w-[180px] sm:w-[220px] lg:w-[250px] h-auto"
            />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] text-[#424242] leading-[1.4] sm:leading-[1.6] font-medium mb-2 sm:mb-4 text-center">
              Intraday and F&O trades
            </h3>
            <p className="text-sm sm:text-base text-[#9b9b9b] leading-[1.7] text-center max-w-xs mx-auto">
              Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
              intraday trades across equity, currency, and commodity trades.
              Flat ₹20 on all option trades.
            </p>
          </div>
        </div>

        <div>
          <div className="flex justify-center">
            <img
              src="/assets/PricingPage/pricing-eq.svg"
              alt="pricing_img3"
              className="w-[180px] sm:w-[220px] lg:w-[250px] h-auto"
            />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] text-[#424242] leading-[1.4] sm:leading-[1.6] font-medium mb-2 sm:mb-4 text-center">
              Free direct MF
            </h3>
            <p className="text-sm sm:text-base text-[#9b9b9b] leading-[1.7] text-center max-w-xs mx-auto">
              All direct mutual fund investments are absolutely free — ₹ 0
              commissions & DP charges.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;