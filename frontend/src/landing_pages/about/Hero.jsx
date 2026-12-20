function Hero() {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 flex justify-center items-center border-b border-[#eee]">
        <h2 className="text-xl sm:text-2xl text-[#424242] leading-[1.5] font-medium text-center max-w-2xl">
          We pioneered the discount broking model in India.{" "}
          <br className="hidden md:block" />
          Now, we are breaking ground with our technology.
        </h2>
      </div>
      <div className="w-full max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10">
        <div>
          <div className="text-sm sm:text-base/8 text-[#424242] my-3 sm:my-4">
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology. We named the company
            Zerodha, a combination of Zero and "Rodha", the Sanskrit word for
            barrier.
          </div>
          <div className="text-sm sm:text-base/8 text-[#424242] my-3 sm:my-4">
            Today, our disruptive pricing models and in-house technology have
            made us the biggest stock broker in India.
          </div>
          <div className="text-sm sm:text-base/8 text-[#424242] my-3 sm:my-4">
            Over 1.8+ crore clients place billions of orders every year through
            our powerful ecosystem of investment platforms, contributing over
            15% of all Indian retail trading volumes.
          </div>
        </div>
        <div>
          <div className="text-sm sm:text-base/8 text-[#424242] my-3 sm:my-4">
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </div>
          <div className="text-sm sm:text-base/8 text-[#424242] my-3 sm:my-4">
            Rainmatter, our fintech fund and incubator, has invested in several
            fintech startups with the goal of growing the Indian capital
            markets.
          </div>
          <div className="text-sm sm:text-base/8 text-[#424242] my-3 sm:my-4">
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our blog or see what the media is saying about
            us or learn more about our business and product philosophies.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;