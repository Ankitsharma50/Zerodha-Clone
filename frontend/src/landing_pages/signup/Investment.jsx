function Investment() {
  return (
    <div className="w-full my-[60px] py-[60px]">
      <h2 className="text-2xl text-[#424242] font-medium text-center mb-[60px]">
        Investment options with Zerodha demat account
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-2 gap-y-[50px] gap-x-[40px] px-[40px] mb-[50px]">
        <div className="flex items-center gap-[30px]">
          <div className="w-[120px] flex-shrink-0 flex justify-center">
            <img
              src="/assets/SignupPage/stocks-acop.svg"
              alt="Stocks icon"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h3 className="text-xl text-[#424242] font-medium mb-[8px]">
              Stocks
            </h3>
            <p className="text-[15px] text-[#666] leading-relaxed">
              Invest in all exchange-listed
              <br />
              securities
            </p>
          </div>
        </div>

        <div className="flex items-center gap-[30px]">
          <div className="w-[120px] flex-shrink-0 flex justify-center">
            <img
              src="/assets/SignupPage/mf-acop.svg"
              alt="Mutual funds icon"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h3 className="text-xl text-[#424242] font-medium mb-[8px]">
              Mutual funds
            </h3>
            <p className="text-[15px] text-[#666] leading-relaxed">
              Invest in commission-free direct
              <br />
              mutual funds
            </p>
          </div>
        </div>

        <div className="flex items-center gap-[30px]">
          <div className="w-[120px] flex-shrink-0 flex justify-center">
            <img
              src="/assets/SignupPage/ipo-acop.svg"
              alt="IPO icon"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h3 className="text-xl text-[#424242] font-medium mb-[8px]">IPO</h3>
            <p className="text-[15px] text-[#666] leading-relaxed">
              Apply to the latest IPOs instantly
              <br />
              via UPI
            </p>
          </div>
        </div>

        <div className="flex items-center gap-[30px]">
          <div className="w-[120px] flex-shrink-0 flex justify-center">
            <img
              src="/assets/SignupPage/fo-acop.svg"
              alt="Futures & options icon"
              className="w-full h-auto"
            />
          </div>
          <div>
            <h3 className="text-xl text-[#424242] font-medium mb-[8px]">
              Futures & options
            </h3>
            <p className="text-[15px] text-[#666] leading-relaxed">
              Hedge and mitigate market risk
              <br />
              through simplified F&O trading
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Investment;
