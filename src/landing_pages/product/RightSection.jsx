function RightSection({ imageURL, productName, description, linkText }) {
  return (
    <div className="flex flex-col md:flex-row md:flex-row-reverse items-center justify-between max-w-5xl mx-auto py-16">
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
          {linkText && (
            <a
              href="#"
              className="text-[#387ed1] font-medium hover:text-[#444]"
            >
              {linkText} <i className="fa-solid fa-arrow-right"></i>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default RightSection;
