function Hero() {
  return (
    <div className="w-[1100px] py-[100px] mx-auto flex flex-col justify-center items-center border-b-[1px] border-[#eee]">
      <h2 className="text-3xl text-[#424242] leading-[1.5] font-medium text-center mb-4">
        Zerodha Products
      </h2>
      <h3 className="text-xl text-[#424242] mb-6">
        Sleek, modern, and intuitive trading platforms
      </h3>
      <span className="text-base text-[#424242]">
        Check out our&nbsp;
        <a href="/" className="text-base text-[#387ed1] hover:text-[#444]">investment offerings <i className="fa-solid fa-arrow-right"></i></a>
      </span>
    </div>
  );
}
export default Hero;
