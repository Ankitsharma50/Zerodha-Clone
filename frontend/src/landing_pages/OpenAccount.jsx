import SignupButton from "./SignupButton.jsx";

function OpenAccount() {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 flex flex-col justify-center items-center">
      <div className="max-w-2xl text-center">
        <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#424242] py-2 sm:py-4">
          Open a Cometra account
        </p>
        <p className="text-sm sm:text-base lg:text-lg text-[#666] pt-1 pb-6 sm:pb-8 leading-relaxed">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>
      </div>
      <SignupButton />
    </div>
  );
}

export default OpenAccount;
