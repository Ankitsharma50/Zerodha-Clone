function People() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
      <h2 className="text-xl sm:text-2xl text-[#424242] leading-[1.5] font-medium text-center">
        People
      </h2>
      <div className="w-full max-w-[900px] mx-auto mt-4 pt-6 sm:pt-10 pb-12 sm:pb-20 flex flex-col md:flex-row justify-between items-center md:items-start gap-8 md:gap-12 lg:gap-16">
        <div className="flex flex-col items-center shrink-0">
          <div className="w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] lg:w-[295px] lg:h-[295px] mb-2.5 rounded-full bg-[url(/assets/AboutPage/nithin-kamath.jpg)] bg-cover bg-center"></div>
          <p className="text-sm sm:text-base text-[#424242] font-normal my-1.5 text-center">
            Nithin Kamath
          </p>
          <p className="text-xs sm:text-sm text-[#424242] font-normal mb-2 text-center">
            Founder, CEO
          </p>
        </div>
        <div className="w-full text-sm sm:text-base/7 text-[#424242]">
          <p className="my-3 sm:my-4">
            Nithin bootstrapped and founded Cometra in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Cometra has changed the landscape of the Indian broking industry.
          </p>
          <p className="my-3 sm:my-4">
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p className="my-3 sm:my-4">Playing basketball is his zen.</p>
          <p>Connect on Homepage / TradingQnA / Twitter</p>
        </div>
      </div>

      <div className="w-full max-w-[1100px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 sm:gap-y-16 lg:gap-y-20 gap-x-6 lg:gap-x-8">
        <div className="flex flex-col items-center">
          <div className="w-[180px] h-[180px] sm:w-[210px] sm:h-[210px] lg:w-[237px] lg:h-[237px] rounded-full bg-[url(/assets/AboutPage/Nikhil.jpg)] bg-cover bg-center"></div>
          <p className="text-sm sm:text-base text-[#424242] font-normal mt-3 mb-1 text-center">
            Nikhil Kamath
          </p>
          <p className="text-xs sm:text-sm text-[#424242] font-normal mb-2 text-center">
            Co-founder & CFO
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-[180px] h-[180px] sm:w-[210px] sm:h-[210px] lg:w-[237px] lg:h-[237px] rounded-full bg-[url(/assets/AboutPage/Kailash.jpg)] bg-cover bg-center"></div>
          <p className="text-sm sm:text-base text-[#424242] font-normal mt-3 mb-1 text-center">
            Dr. Kailash Nadh
          </p>
          <p className="text-xs sm:text-sm text-[#424242] font-normal mb-2 text-center">
            CTO
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-[180px] h-[180px] sm:w-[210px] sm:h-[210px] lg:w-[237px] lg:h-[237px] rounded-full bg-[url(/assets/AboutPage/Venu.jpg)] bg-cover bg-center"></div>
          <p className="text-sm sm:text-base text-[#424242] font-normal mt-3 mb-1 text-center">
            Venu Madhav
          </p>
          <p className="text-xs sm:text-sm text-[#424242] font-normal mb-2 text-center">
            COO
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-[180px] h-[180px] sm:w-[210px] sm:h-[210px] lg:w-[237px] lg:h-[237px] rounded-full bg-[url(/assets/AboutPage/Seema.jpg)] bg-cover bg-center"></div>
          <p className="text-sm sm:text-base text-[#424242] font-normal mt-3 mb-1 text-center">
            Seema Patil
          </p>
          <p className="text-xs sm:text-sm text-[#424242] font-normal mb-2 text-center">
            Director
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-[180px] h-[180px] sm:w-[210px] sm:h-[210px] lg:w-[237px] lg:h-[237px] rounded-full bg-[url(/assets/AboutPage/karthik.jpg)] bg-cover bg-center"></div>
          <p className="text-sm sm:text-base text-[#424242] font-normal mt-3 mb-1 text-center">
            Karthik Rangappa
          </p>
          <p className="text-xs sm:text-sm text-[#424242] font-normal mb-2 text-center">
            Chief of Education
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-[180px] h-[180px] sm:w-[210px] sm:h-[210px] lg:w-[237px] lg:h-[237px] rounded-full bg-[url(/assets/AboutPage/Austin.jpg)] bg-cover bg-center"></div>
          <p className="text-sm sm:text-base text-[#424242] font-normal mt-3 mb-1 text-center">
            Austin Prakesh
          </p>
          <p className="text-xs sm:text-sm text-[#424242] font-normal mb-2 text-center">
            Director Strategy
          </p>
        </div>
      </div>
    </div>
  );
}

export default People;