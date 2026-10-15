import SignupButton from "./SignupButton.jsx";

function OpenAccount() {
  return (
    <div className="w-full flex flex-col justify-center items-center">
      <div className="text-center">
        <p className="text-2xl font-semibold text-[#424242] py-4">
          Open a Zerodha account
        </p>
        <p className="text-lg text-[#666] pt-2 pb-8">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>
      </div>
      <SignupButton />
    </div>
  );
}

export default OpenAccount;
