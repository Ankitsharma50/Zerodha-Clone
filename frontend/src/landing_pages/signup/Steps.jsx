function Steps() {
  return (
    <div className="w-full py-[80px] bg-[#fafafb]">
      <h2 className="text-3xl text-[#424242] font-medium text-center mb-[80px]">
        Steps to open a demat account with Zerodha
      </h2>

      <div className="max-w-5xl mx-auto flex items-center justify-between px-[20px]">
        <div className="w-1/2 flex justify-center">
          <img
            src="/assets/SignupPage/steps-acop.svg"
            alt="Steps to open account"
            className="w-[90%] h-auto"
          />
        </div>

        <div className="w-1/2 pl-[60px] flex flex-col">
          <div className="flex items-center gap-[20px] pb-[25px] border-b border-[#eee]">
            <div className="w-[35px] h-[35px] rounded-full bg-[#f8f9fa] flex items-center justify-center text-[15px] text-[#666] font-medium border border-[#eee]">
              01
            </div>
            <h3 className="text-xl text-[#424242] font-medium">
              Enter the requested details
            </h3>
          </div>

          <div className="flex items-center gap-[20px] py-[25px] border-b border-[#eee]">
            <div className="w-[35px] h-[35px] rounded-full bg-[#f8f9fa] flex items-center justify-center text-[15px] text-[#666] font-medium border border-[#eee]">
              02
            </div>
            <h3 className="text-xl text-[#424242] font-medium">
              Complete e-sign & verification
            </h3>
          </div>

          <div className="flex items-center gap-[20px] pt-[25px]">
            <div className="w-[35px] h-[35px] rounded-full bg-[#f8f9fa] flex items-center justify-center text-[15px] text-[#666] font-medium border border-[#eee]">
              03
            </div>
            <h3 className="text-xl text-[#424242] font-medium">
              Start investing!
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Steps;
