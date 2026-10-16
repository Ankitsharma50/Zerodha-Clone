function People() {
  return (
    <>
      <h2 className="text-[1.5rem] text-[#424242] leading-[1.5] font-medium text-center">
        People
      </h2>
      <div className="w-[900px] h-auto mt-4 pt-[40px] pb-[100px] flex justify-self-center justify-between items-start gap-x-16">
        <div className="w-auto flex flex-col items-center">
          <div className="w-[295px] h-[295px] mb-[10px] rounded-full bg-[url(/assets/AboutPage/nithin-kamath.jpg)] bg-cover bg-center"></div>
          <p className="text-base text-[#424242] font-normal my-2 text-center">
            Nithin Kamath
          </p>
          <p className="text-sm text-[#424242] font-normal mb-2 text-center">
            Founder, CEO
          </p>
        </div>
        <div className="w-auto align-start">
          <p className="text-base/7 text-[#424242] my-4">
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p className="text-base/7 text-[#424242] my-4">
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p className="text-base/7 text-[#424242] my-4">
            Playing basketball is his zen.
          </p>
          <p>Connect on Homepage / TradingQnA / Twitter</p>
        </div>
      </div>
      <div className="max-width-[1100px] mx-[170px] grid grid-cols-3 gap-y-20 gap-x-4">
        <div className="w-auto flex flex-col items-center">
          <div className="w-[237px] h-[237px] px-[20px] py-[50px] rounded-full bg-[url(/assets/AboutPage/Nikhil.jpg)] bg-cover bg-center"></div>
          <p className="text-base text-[#424242] font-normal mt-2 mb-1 text-center">
            Nikhil Kamath
          </p>
          <p className="text-sm text-[#424242] font-normal mb-2 text-center">
            Co-founder & CFO
          </p>
        </div>
        <div className="w-auto flex flex-col items-center">
          <div className="w-[237px] h-[237px] px-[20px] py-[50px] rounded-full bg-[url(/assets/AboutPage/Kailash.jpg)] bg-cover bg-center"></div>
          <p className="text-base text-[#424242] font-normal mt-2 mb-1 text-center">
            Dr. Kailash Nadh
          </p>
          <p className="text-sm text-[#424242] font-normal mb-2 text-center">
            CTO
          </p>
        </div>
        <div className="w-auto flex flex-col items-center">
          <div className="w-[237px] h-[237px] px-[20px] py-[50px] rounded-full bg-[url(/assets/AboutPage/Venu.jpg)] bg-cover bg-center"></div>
          <p className="text-base text-[#424242] font-normal mt-2 mb-1 text-center">
            Venu Madhav
          </p>
          <p className="text-sm text-[#424242] font-normal mb-2 text-center">
            COO
          </p>
        </div>
        <div className="w-auto flex flex-col items-center">
          <div className="w-[237px] h-[237px] px-[20px] py-[50px] rounded-full bg-[url(/assets/AboutPage/Seema.jpg)] bg-cover bg-center"></div>
          <p className="text-base text-[#424242] font-normal mt-2 mb-1 text-center">
            Seema Patil
          </p>
          <p className="text-sm text-[#424242] font-normal mb-2 text-center">
            Director
          </p>
        </div>
        <div className="w-auto flex flex-col items-center">
          <div className="w-[237px] h-[237px] px-[20px] py-[50px] rounded-full bg-[url(/assets/AboutPage/karthik.jpg)] bg-cover bg-center"></div>
          <p className="text-base text-[#424242] font-normal mt-2 mb-1 text-center">
           Karthik Rangappa
          </p>
          <p className="text-sm text-[#424242] font-normal mb-2 text-center">
            Chief of Education
          </p>
        </div>
        <div className="w-auto flex flex-col items-center">
          <div className="w-[237px] h-[237px] px-[20px] py-[50px] rounded-full bg-[url(/assets/AboutPage/Austin.jpg)] bg-cover bg-center"></div>
          <p className="text-base text-[#424242] font-normal mt-2 mb-1 text-center">
            Austin Prakesh
          </p>
          <p className="text-sm text-[#424242] font-normal mb-2 text-center">
            Director Strategy
          </p>
        </div>
      </div>
    </>
  );
}

export default People;
