function Trust() {
  return (
    <div className="px-5 mb-20 flex justify-center">
      <div className="w-108 h-175 text-[#424242] mr-4">
        <h2 className="text-2xl font-semibold mb-10">Trust with confidence</h2>

        <div className="w-full h-40 px-1">
          <p className="text-xl font-medium leading-[1.6]">
            Customer-first always
          </p>
          <p className="mt-1.25 mb-8 text-base font-normal text-[#666]">
            That's why 1.8+ crore customers trust Zerodha with ~ ₹9 lakh crores
            of equity investments, making us India’s largest broker;
            contributing to 15% of daily retail exchange volumes in India.
          </p>
        </div>

        <div className="w-full h-40 px-1">
          <p className="text-xl font-medium leading-[1.6]">
            No spam or gimmicks
          </p>
          <p className="mt-1.25 mb-8 text-base font-normal text-[#666]">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like.
            <a href="/about" className="text-[#387ed1] font-semibold">
              {" "}
              Our philosophies.
            </a>
          </p>
        </div>

        <div className="w-full h-40 px-1">
          <p className="text-xl font-medium leading-[1.6]">
            The Zerodha universe
          </p>
          <p className="mt-1.25 mb-8 text-base font-normal text-[#666]">
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>
        </div>

        <div className="w-full h-40 px-1">
          <p className="text-xl font-medium leading-[1.6]">
            Do better with money
          </p>
          <p className="mt-1.25 mb-8 text-base font-normal text-[#666]">
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>
      </div>
      <div>
        <div className="w-153 h-156">
          <a href="/products">
            <img
              src="/assets/HomePage/ecosystem.png"
              alt="ecosystem_img"
              className="w-full"
            />
          </a>
        </div>
        <div className="flex justify-center">
          <a
            href="/products"
            className="text-center text-base font-medium text-[#387ed1] hover:text-[#424242]"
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
