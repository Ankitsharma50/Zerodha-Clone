function Hero() {
  return (
    <div className="max-w-[1100px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 flex flex-col justify-center items-center border-b border-[#eee]">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#424242] leading-[1.4] sm:leading-[1.5] font-medium text-center mb-3 sm:mb-4">
        Zerodha Products
      </h2>
      <h3 className="text-base sm:text-lg lg:text-xl text-[#424242] text-center mb-4 sm:mb-6">
        Sleek, modern, and intuitive trading platforms
      </h3>
      <span className="text-sm sm:text-base text-[#424242] text-center">
        Check out our&nbsp;
        <a
          href="/"
          className="text-sm sm:text-base text-[#387ed1] hover:text-[#444] whitespace-nowrap"
        >
          investment offerings <i className="fa-solid fa-arrow-right"></i>
        </a>
      </span>
    </div>
  );
}

export default Hero;