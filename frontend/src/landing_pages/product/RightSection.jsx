function RightSection({ imageURL, productName, description, linkText }) {
  return (
    <div className="flex flex-col md:flex-row-reverse items-center justify-between max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 gap-8 md:gap-4">
      <div className="w-full md:w-1/2 p-0 md:p-4">
        <img
          src={imageURL}
          alt={productName}
          className="w-full max-w-[460px] md:max-w-none h-auto mx-auto object-contain"
        />
      </div>

      <div className="w-full md:w-1/2 p-0 md:p-4 md:pr-12 lg:pr-16">
        <h2 className="text-2xl sm:text-3xl font-medium text-gray-800 mb-3 sm:mb-5">
          {productName}
        </h2>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-5 sm:mb-6">
          {description}
        </p>

        {linkText && (
          <div className="flex flex-wrap gap-6 text-sm sm:text-base">
            <a
              href="#"
              className="text-[#387ed1] font-medium hover:text-[#444]"
            >
              {linkText} <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default RightSection;