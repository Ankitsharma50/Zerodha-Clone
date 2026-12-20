function Steps() {
  return (
    <div className="w-full py-12 sm:py-16 lg:py-[80px] bg-[#fafafb]">
      <h2 className="text-2xl sm:text-3xl text-[#424242] font-medium text-center px-4 mb-10 sm:mb-14 lg:mb-[80px] leading-snug">
        Steps to open a demat account with Zerodha
      </h2>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10 px-4 sm:px-6 lg:px-8">
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/assets/SignupPage/steps-acop.svg"
            alt="Steps to open account"
            className="w-full max-w-[300px] sm:max-w-[360px] md:max-w-[90%] h-auto"
          />
        </div>

        <div className="w-full md:w-1/2 md:pl-8 lg:pl-[60px] flex flex-col">
          <div className="flex items-center gap-4 sm:gap-[20px] pb-5 sm:pb-[25px] border-b border-[#eee]">
            <div className="w-[32px] h-[32px] sm:w-[35px] sm:h-[35px] shrink-0 rounded-full bg-[#f8f9fa] flex items-center justify-center text-sm sm:text-[15px] text-[#666] font-medium border border-[#eee]">
              01
            </div>
            <h3 className="text-base sm:text-lg lg:text-xl text-[#424242] font-medium">
              Enter the requested details
            </h3>
          </div>

          <div className="flex items-center gap-4 sm:gap-[20px] py-5 sm:py-[25px] border-b border-[#eee]">
            <div className="w-[32px] h-[32px] sm:w-[35px] sm:h-[35px] shrink-0 rounded-full bg-[#f8f9fa] flex items-center justify-center text-sm sm:text-[15px] text-[#666] font-medium border border-[#eee]">
              02
            </div>
            <h3 className="text-base sm:text-lg lg:text-xl text-[#424242] font-medium">
              Complete e-sign & verification
            </h3>
          </div>

          <div className="flex items-center gap-4 sm:gap-[20px] pt-5 sm:pt-[25px]">
            <div className="w-[32px] h-[32px] sm:w-[35px] sm:h-[35px] shrink-0 rounded-full bg-[#f8f9fa] flex items-center justify-center text-sm sm:text-[15px] text-[#666] font-medium border border-[#eee]">
              03
            </div>
            <h3 className="text-base sm:text-lg lg:text-xl text-[#424242] font-medium">
              Start investing!
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Steps;