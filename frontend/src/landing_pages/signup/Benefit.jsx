function Benefit() {
  return (
    <div className="w-full py-[100px]">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-[20px]">
        <div className="w-1/2 pr-[40px]">
          <img
            src="/assets/SignupPage/acop-benefits.svg"
            alt="Benefits of Zerodha"
            className="w-[85%] h-auto mb-[30px]"
          />
          <h2 className="text-3xl text-[#424242] font-medium leading-snug w-[90%]">
            Benefits of opening a Zerodha demat account
          </h2>
        </div>

        <div className="w-1/2 flex flex-col gap-[45px] pl-[20px]">
          <div>
            <h3 className="text-[22px] text-[#424242] font-medium mb-[12px]">
              Unbeatable pricing
            </h3>
            <p className="text-[16px] text-[#666] leading-relaxed">
              Zero charges for equity & mutual fund investments. Flat ₹20 fees
              for intraday and F&O trades.
            </p>
          </div>

          <div>
            <h3 className="text-[22px] text-[#424242] font-medium mb-[12px]">
              Best investing experience
            </h3>
            <p className="text-[16px] text-[#666] leading-relaxed">
              Simple and intuitive trading platform with an easy-to-understand
              user interface.
            </p>
          </div>

          <div>
            <h3 className="text-[22px] text-[#424242] font-medium mb-[12px]">
              No spam or gimmicks
            </h3>
            <p className="text-[16px] text-[#666] leading-relaxed">
              Committed to transparency — no gimmicks, spam, "gamification", or
              intrusive push notifications.
            </p>
          </div>

          <div>
            <h3 className="text-[22px] text-[#424242] font-medium mb-[12px]">
              The Zerodha universe
            </h3>
            <p className="text-[16px] text-[#666] leading-relaxed">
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
