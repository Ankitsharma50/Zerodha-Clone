function Hero() {
  return (
    <div className="w-full h-vh flex flex-col justify-center items-center">
      <div className="w-[1100px] h-[72px] py-[100px] mx-[170px] flex justify-center items-center border-b-[1px] border-[#eee]">
        <h2 className="text-[1.5rem] text-[#424242] leading-[1.5] font-medium text-center">
          We pioneered the discount broking model in India.
          <br />
          Now, we are breaking ground with our technology.
        </h2>
      </div>
      <div className="w-[1440px] py-[80px] px-[270px] flex space-x-8 place-content-evenly">
        <div className="w-1/2">
          <div className="text-base/8 text-[#424242] my-4">
            We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.
          </div>
          <div className="text-base/8 text-[#424242] my-4">
            Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.
          </div>
          <div className="text-base/8 text-[#424242] my-4">
            Over 1.8+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.
          </div>
        </div>
        <div className="w-1/2">
          <div className="text-base/8 text-[#424242] my-4">
            In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.
          </div>
          <div className="text-base/8 text-[#424242] my-4">
            Rainmatter, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.
          </div>
          <div className="text-base/8 text-[#424242] my-4">
            And yet, we are always up to something new every day. Catch up on the latest updates on our blog or see what the media is saying about us or learn more about our business and product philosophies.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
