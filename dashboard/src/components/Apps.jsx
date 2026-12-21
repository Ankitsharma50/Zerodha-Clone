import { Link } from "react-router-dom";

const Apps = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[65vh] sm:min-h-[75vh] w-full bg-white px-4 py-8">
      <div className="w-16 h-16 sm:w-24 sm:h-24 mb-4 sm:mb-6 flex items-center justify-center">
        <img
          src="/assets/logo.svg"
          alt="kite_logo"
          className="w-full h-full object-contain"
        />
      </div>

      <h2 className="text-xl sm:text-2xl font-medium text-[#424242] mb-2 sm:mb-3 text-center">
        Apps coming soon...
      </h2>

      <p className="text-xs sm:text-sm md:text-[15px] text-[#666] max-w-md text-center leading-relaxed">
        We are currently building this section. Soon, you will be able to
        connect and authorize third-party applications to your Zerodha account.
      </p>

      <Link
        to="/"
        className="mt-6 sm:mt-8 px-5 py-2 sm:px-6 sm:py-2.5 text-sm sm:text-base bg-[#4184f3] text-white rounded-sm font-medium hover:opacity-90 transition-opacity"
      >
        Go to Summary
      </Link>
    </div>
  );
};

export default Apps;