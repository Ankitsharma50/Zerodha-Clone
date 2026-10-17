function Hero() {
  return (
    <div className="w-full mx-auto px-4 lg:px-8">
      <div className="py-[100px]">
        <h2 className="text-[1.75rem] text-[#424242] text-center font-medium mb-3">
          Charges
        </h2>
        <p className="text-xl text-[#9b9b9b] text-center font-normal">
          List of all charges and taxes
        </p>
      </div>

      <div className="w-full grid grid-cols-3 gap-x-8">
        <div>
          <div className="flex justify-center">
            <img
              src="/assets/PricingPage/pricing-eq.svg"
              alt="pricing_img1"
              className="w-[250px]"
            />
          </div>
          <div>
            <h3 className="text-[1.75rem] text-[#424242] leading-[1.6] font-medium mb-4 text-center">
              Free equity delivery
            </h3>
            <p className="text-base text-[#9b9b9b] leading-[1.7] text-center">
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
              className="w-[250px]"
            />
          </div>
          <div>
            <h3 className="text-[1.75rem] text-[#424242] leading-[1.6] font-medium mb-4 text-center">
              Intraday and F&O trades
            </h3>
            <p className="text-base text-[#9b9b9b] leading-[1.7] text-center">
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
              className="w-[250px]"
            />
          </div>
          <div>
            <h3 className="text-[1.75rem] text-[#424242] leading-[1.6] font-medium mb-4 text-center">
              Free direct MF
            </h3>
            <p className="text-base text-[#9b9b9b] leading-[1.7] text-center">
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
