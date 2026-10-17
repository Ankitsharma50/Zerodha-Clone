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
    <div className="flex flex-col md:flex-row items-center justify-between max-w-5xl mx-auto py-16">
      <div className="w-full md:w-1/2 p-4">
        <img
          src={imageURL}
          alt={productName}
          className="w-full object-contain"
        />
      </div>

      <div className="w-full md:w-1/2 p-4 md:pl-16">
        <h2 className="text-3xl font-medium text-gray-800 mb-5">
          {productName}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-6">{description}</p>

        <div className="flex flex-wrap gap-6 mb-6">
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
              Coin <i className="fa-solid fa-arrow-right"></i>
            </a>
          )}
        </div>

        <div className="flex gap-4">
          {googlePlay && (
            <a href="#">
              <img
                src="/assets/googlePlayBadge.svg"
                alt="Google Play"
                className="h-10 hover:opacity-80"
              />
            </a>
          )}
          {appStore && (
            <a href="#">
              <img
                src="/assets/appstoreBadge.svg"
                alt="App Store"
                className="h-10 hover:opacity-80"
              />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
