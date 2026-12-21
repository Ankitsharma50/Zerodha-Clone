function LeftSection({
  imageURL,
  productName,
  description,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
  coinLink,
}) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 gap-8 md:gap-4">
      <div className="w-full md:w-1/2 p-0 md:p-4">
        <img
          src={imageURL}
          alt={productName}
          className="w-full max-w-[460px] md:max-w-none h-auto mx-auto object-contain"
        />
      </div>

      <div className="w-full md:w-1/2 p-0 md:p-4 md:pl-12 lg:pl-16">
        <h2 className="text-2xl sm:text-3xl font-medium text-gray-800 mb-3 sm:mb-5">
          {productName}
        </h2>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-5 sm:mb-6">
          {description}
        </p>

        {(tryDemo || learnMore || coinLink) && (
          <div className="flex flex-wrap gap-x-6 gap-y-3 mb-5 sm:mb-6 text-sm sm:text-base">
            {tryDemo && (
              <a
                href="#"
                className="text-[#387ed1] font-medium hover:text-[#444]"
              >
                Try demo <i className="fa-solid fa-arrow-right"></i>
              </a>
            )}
            {learnMore && (
              <a
                href="#"
                className="text-[#387ed1] font-medium hover:text-[#444]"
              >
                Learn more <i className="fa-solid fa-arrow-right"></i>
              </a>
            )}
            {coinLink && (
              <a
                href="#"
                className="text-[#387ed1] font-medium hover:text-[#444]"
              >
                Cometra Funds <i className="fa-solid fa-arrow-right"></i>
              </a>
            )}
          </div>
        )}

        {(googlePlay || appStore) && (
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {googlePlay && (
              <a href="#">
                <img
                  src="/assets/googlePlayBadge.svg"
                  alt="Google Play"
                  className="h-9 sm:h-10 w-auto hover:opacity-80"
                />
              </a>
            )}
            {appStore && (
              <a href="#">
                <img
                  src="/assets/appstoreBadge.svg"
                  alt="App Store"
                  className="h-9 sm:h-10 w-auto hover:opacity-80"
                />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default LeftSection;