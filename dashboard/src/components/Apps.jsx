import {Link} from "react-router-dom";
const Apps = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] w-full bg-white">
      <div className="w-24 h-24 mb-6 flex items-center justify-center ">
        <img src="/assets/logo.png" alt="kite_logo"/>
      </div>

      <h2 className="text-2xl font-medium text-[#424242] mb-3">
        Apps coming soon...
      </h2>

      <p className="text-[15px] text-[#666] max-w-md text-center leading-relaxed">
        We are currently building this section. Soon, you will be able to connect and authorize third-party applications to your Zerodha account.
      </p>

      <Link
        to="/" 
        className="mt-8 px-6 py-2.5 bg-[#4184f3] text-white rounded-sm font-medium hover:opacity-90 transition-opacity"
      >
        Go to Summary
      </Link>
    </div>
  );
};

export default Apps;