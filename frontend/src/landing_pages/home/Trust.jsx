function Trust() {
  return (
    <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 mb-14 sm:mb-20 lg:mb-24 flex flex-col lg:flex-row justify-between items-center lg:items-start gap-10 lg:gap-12">
      <div className="w-full lg:w-[440px] text-[#424242]">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-10">
          Trust with confidence
        </h2>

        <div className="w-full mb-6 sm:mb-8">
          <p className="text-lg sm:text-xl font-medium leading-[1.6]">
            Customer-first always
          </p>
          <p className="mt-1.5 text-sm sm:text-base font-normal text-[#666] leading-relaxed">
            That's why 1.8+ crore customers trust Cometra with ~ ₹9 lakh crores
            of equity investments, making us India’s largest broker;
            contributing to 15% of daily retail exchange volumes in India.
          </p>
        </div>

        <div className="w-full mb-6 sm:mb-8">
          <p className="text-lg sm:text-xl font-medium leading-[1.6]">
            No spam or gimmicks
          </p>
          <p className="mt-1.5 text-sm sm:text-base font-normal text-[#666] leading-relaxed">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like.
            <a href="/about" className="text-[#387ed1] font-semibold">
              {" "}
              Our philosophies.
            </a>
          </p>
        </div>

        <div className="w-full mb-6 sm:mb-8">
          <p className="text-lg sm:text-xl font-medium leading-[1.6]">
            The Cometra universe
          </p>
          <p className="mt-1.5 text-sm sm:text-base font-normal text-[#666] leading-relaxed">
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>
        </div>

        <div className="w-full">
          <p className="text-lg sm:text-xl font-medium leading-[1.6]">
            Do better with money
          </p>
          <p className="mt-1.5 text-sm sm:text-base font-normal text-[#666] leading-relaxed">
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>
      </div>

      <div className="w-full lg:flex-1 max-w-[600px] flex flex-col items-center">
        <a href="/products" className="w-full">
          <img
            src="/assets/HomePage/ecosystem.png"
            alt="ecosystem_img"
            className="w-full h-auto"
          />
        </a>
        <div className="flex justify-center mt-4">
          <a
            href="/products"
            className="text-center text-sm sm:text-base font-medium text-[#387ed1] hover:text-[#424242]"
          >
            Explore Our Products&nbsp;&nbsp;
            <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Trust;