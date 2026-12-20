import SignupButton from "../SignupButton.jsx";

function Hero() {
  return (
    <main className="w-full px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 lg:pb-28">
      <div className="mt-8 sm:mt-14 lg:mt-20 px-0 sm:px-6 flex justify-center">
        <img
          src="/assets/HomePage/landing.svg"
          alt="landing_img"
          className="w-full max-w-[910px] h-auto"
        />
      </div>
      <div className="flex flex-col items-center mt-8 sm:mt-12 lg:mt-14 max-w-2xl mx-auto">
        <p className="text-2xl sm:text-3xl lg:text-4xl text-[#424242] font-medium tracking-wide text-center">
          Invest in everything
        </p>
        <p className="text-sm sm:text-base md:text-xl text-[#424242] font-normal text-center mt-3 sm:mt-4 mb-4 sm:mb-5 leading-relaxed">
          Online platform to invest in stocks, IPOs, derivatives, mutual funds,
          ETFs, bonds, and more.
        </p>
      </div>
      <div className="flex justify-center mt-4 sm:mt-6">
        <SignupButton />
      </div>
    </main>
  );
}

export default Hero;