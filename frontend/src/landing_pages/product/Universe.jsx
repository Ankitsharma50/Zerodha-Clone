import SignupButton from "../SignupButton.jsx";

function Universe() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
      <div className="mb-8 sm:mb-10 flex flex-col text-center text-[#424242]">
        <h3 className="text-xl md:text-2xl leading-[1.5] font-medium">
          The Zerodha Universe
        </h3>
        <p className="text-sm md:text-base my-3 sm:my-4 leading-[1.8] max-w-2xl mx-auto">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      {/* Grid Section */}
      <div className="flex justify-center">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
          <div className="flex flex-col justify-start items-center p-2 sm:p-4">
            <img
              src="/assets/ProductsPage/zerodhaFundhouse.png"
              alt="Zerodha Fundhouse"
              className="h-[45px] sm:h-[55px] object-contain mb-3 sm:mb-4"
            />
            <p className="text-xs md:text-sm text-[#666] font-normal text-center leading-relaxed max-w-xs">
              Our asset management venture that is creating simple and
              transparent index funds to help you save for your goals.
            </p>
          </div>

          <div className="flex flex-col justify-start items-center p-2 sm:p-4">
            <img
              src="/assets/ProductsPage/sensibullLogo.svg"
              alt="Sensibull"
              className="h-[45px] sm:h-[55px] p-1.5 sm:p-2 object-contain mb-3 sm:mb-4"
            />
            <p className="text-xs md:text-sm text-[#666] font-normal text-center leading-relaxed max-w-xs">
              Options trading platform that lets you create strategies, analyze
              positions, and examine data points like open interest, FII/DII,
              and more.
            </p>
          </div>

          <div className="flex flex-col justify-start items-center p-2 sm:p-4">
            <img
              src="/assets/ProductsPage/tijori.svg"
              alt="Tijori"
              className="h-[45px] sm:h-[55px] object-contain mb-3 sm:mb-4"
            />
            <p className="text-xs md:text-sm text-[#666] font-normal text-center leading-relaxed max-w-xs">
              Investment research platform that offers detailed insights on
              stocks, sectors, supply chains, and more.
            </p>
          </div>

          <div className="flex flex-col justify-start items-center p-2 sm:p-4">
            <img
              src="/assets/ProductsPage/streakLogo.png"
              alt="Streak"
              className="h-[45px] sm:h-[55px] object-contain mb-3 sm:mb-4"
            />
            <p className="text-xs md:text-sm text-[#666] font-normal text-center leading-relaxed max-w-xs">
              Systematic trading platform that allows you to create and backtest
              strategies without coding.
            </p>
          </div>

          <div className="flex flex-col justify-start items-center p-2 sm:p-4">
            <img
              src="/assets/ProductsPage/smallcaseLogo.png"
              alt="Smallcase"
              className="h-[45px] sm:h-[55px] object-contain mb-3 sm:mb-4"
            />
            <p className="text-xs md:text-sm text-[#666] font-normal text-center leading-relaxed max-w-xs">
              Thematic investing platform that helps you invest in diversified
              baskets of stocks on ETFs.
            </p>
          </div>

          <div className="flex flex-col justify-start items-center p-2 sm:p-4">
            <img
              src="/assets/ProductsPage/dittoLogo.png"
              alt="Ditto Insurance"
              className="h-[45px] sm:h-[55px] object-contain mb-3 sm:mb-4"
            />
            <p className="text-xs md:text-sm text-[#666] font-normal text-center leading-relaxed max-w-xs">
              Personalized advice on life and health insurance. No spam and no
              mis-selling.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-8 sm:mt-10">
        <SignupButton />
      </div>
    </div>
  );
}

export default Universe;