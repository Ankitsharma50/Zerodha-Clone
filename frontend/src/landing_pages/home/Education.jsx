function Education() {
  return (
    <div className="max-w-[1100px] w-full mx-auto px-4 sm:px-6 lg:px-8 my-14 sm:my-20 lg:my-28 flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-12">
      <div className="w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[432px]">
        <img
          src="/assets/HomePage/index-education.svg"
          alt="edu_img"
          className="w-full h-auto"
        />
      </div>
      <div className="text-[#424242] w-full lg:max-w-[528px]">
        <p className="text-xl sm:text-2xl font-semibold mb-5 sm:mb-8">
          Free and open market education
        </p>
        <div className="text-sm sm:text-base lg:text-lg leading-relaxed font-normal mb-5 sm:mb-6">
          <p className="mb-2">
            Cometra Learn, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a
            href="/varsity"
            className="inline-block text-sm sm:text-base font-medium text-[#387ed1] hover:text-[#424242]"
          >
            Cometra Learn&nbsp;&nbsp;<i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
        <div className="text-sm sm:text-base lg:text-lg leading-relaxed font-normal">
          <p className="mb-2">
            Cometra Community, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a
            href="/tradingq&a"
            className="inline-block text-sm sm:text-base font-medium text-[#387ed1] hover:text-[#424242]"
          >
            Cometra Community&nbsp;&nbsp;<i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;