import SignupButton from "../SignupButton";

function Education() {
  return (
    <div className="max-w-[1100px] h-auto mx-auto mt-30 mb-35 flex flex-wrap justify-between items-center">
      <div className="w-[432px] h-[315px]">
        <img src="/assets/HomePage/index-education.svg" alt="edu_img" />
      </div>
      <div className="text-[#424242] w-[528px] h-[286px]">
        <p className="text-2xl font-semibold mb-10">
          Free and open market education
        </p>
        <div className="text-xl/8 font-normal mb-3">
          <p className="mb-2">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="/varsity" className="mb-3 text-base font-medium text-[#387ed1] hover:text-[#424242]">
            Varsity&nbsp;&nbsp;<i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
        <div className="text-xl/8 font-normal mb-3">
          <p className="mb-2">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="/tradingq&a" className="mb-3 text-base font-medium text-[#387ed1] hover:text-[#424242]">
            TradingQ&A&nbsp;&nbsp;<i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
