import React, { useState } from "react";

function Categories() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const supportCategories = [
    {
      title: "Account Opening",
      icon: (
        <svg
          className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.6}
        >
          <circle cx="12" cy="12" r="9" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8v8m4-4H8"
          />
        </svg>
      ),
      links: [
        "Resident individual",
        "Minor",
        "Non Resident Indian (NRI)",
        "Company, Partnership, HUF and LLP",
        "Glossary",
      ],
    },
    {
      title: "Your Cometra Account",
      icon: (
        <svg
          className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.6}
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="10" r="3" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7.5 18.2a6 6 0 019 0"
          />
        </svg>
      ),
      links: [
        "Your Profile",
        "Account modification",
        "Client Master Report (CMR) and Depository Participant (DP)",
        "Nomination",
        "Transfer and conversion of securities",
      ],
    },
    {
      title: "Cometra Terminal",
      icon: (
        <svg
          className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.6}
        >
          <circle cx="12" cy="12" r="9" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 9l-6 3 6 3-2-3 2-3z"
          />
        </svg>
      ),
      links: [
        "IPO",
        "Trading FAQs",
        "Margin Trading Facility (MTF) and Margins",
        "Charts and orders",
        "Alerts and Nudges",
        "General",
      ],
    },
    {
      title: "Funds",
      icon: (
        <svg
          className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.6}
        >
          <circle cx="12" cy="12" r="9" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.5 8.5h5m-5 2.75h5M12 11.25c1.5 0 2.5-.6 2.5-1.375S13.5 8.5 12 8.5H9.5m0 2.75l3.5 4.75"
          />
        </svg>
      ),
      links: ["Add money", "Withdraw money", "Add bank accounts", "eMandates"],
    },
    {
      title: "Cometra Analytics",
      icon: (
        <svg
          className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.6}
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 14.5a4 4 0 001-2.5"
          />
        </svg>
      ),
      links: [
        "Portfolio",
        "Corporate actions",
        "Funds statement",
        "Reports",
        "Profile",
        "Segments",
      ],
    },
    {
      title: "Cometra Funds",
      icon: (
        <svg
          className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.6}
        >
          <circle cx="12" cy="12" r="9" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 7a5 5 0 00-5 5"
          />
        </svg>
      ),
      links: [
        "Mutual funds",
        "National Pension Scheme (NPS)",
        "Fixed Deposit (FD)",
        "Features on Cometra Funds",
        "Payments and Orders",
        "General",
      ],
    },
  ];

  return (
    <div className="w-full bg-white pt-6 pb-14 sm:pt-10 sm:pb-20">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row justify-between gap-7 lg:gap-[36px]">
        {/* LEFT COLUMN: Accordions (67%) */}
        <div className="w-full lg:w-[67%] flex flex-col gap-3.5 sm:gap-[20px]">
          {supportCategories.map((category, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="border border-[#eee] rounded-[3px] bg-white transition-all overflow-hidden"
              >
                {/* Accordion Header */}
                <div
                  className="flex items-stretch min-h-[54px] sm:min-h-[62px] cursor-pointer group select-none"
                  onClick={() => toggleAccordion(index)}
                >
                  {/* Left Icon Box */}
                  <div className="w-[50px] sm:w-[62px] shrink-0 flex justify-center items-center bg-[#f4f8fb] border-r border-[#eee] text-[#387ed1]">
                    {category.icon}
                  </div>

                  {/* Title */}
                  <div className="flex-1 flex items-center px-4 py-2 sm:px-[22px]">
                    <span className="text-[15px] sm:text-[17.5px] font-medium text-[#424242] group-hover:text-[#387ed1] transition-colors">
                      {category.title}
                    </span>
                  </div>

                  {/* Right Chevron */}
                  <div className="flex items-center px-3.5 sm:px-[22px] shrink-0 text-[#387ed1]">
                    <svg
                      className={`w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] transition-transform duration-300 ease-[cubic-bezier(.4,0,.2,1)] ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>

                {/* Smooth Accordion Body Animation */}
                <div
                  style={{
                    maxHeight: isOpen ? "500px" : "0px",
                    transition:
                      "max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.45s ease",
                  }}
                  className={`overflow-hidden ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="border-t border-[#eee] py-4 pl-10 pr-4 sm:py-[22px] sm:pl-[84px] sm:pr-[24px]">
                    <ul className="list-disc marker:text-[#387ed1] space-y-2.5 sm:space-y-[14px]">
                      {category.links.map((link, linkIdx) => (
                        <li key={linkIdx}>
                          <a
                            href="#"
                            className="text-[13.5px] sm:text-[14.5px] text-[#387ed1] hover:text-[#424242] transition-colors"
                          >
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: Featured & Quick Links (30%) */}
        <div className="w-full lg:w-[30%] flex flex-col gap-5 sm:gap-[24px]">
          {/* Featured Updates Box */}
          <div
            style={{ backgroundColor: "#fff4e5" }}
            className="border-l-[6px] sm:border-l-[8px] border-[#ff9800] bg-[#fff4e5] py-4 px-5 sm:py-[18px] sm:px-[22px]"
          >
            <ul className="list-disc marker:text-[#387ed1] pl-4 sm:pl-[18px] space-y-3 sm:space-y-[14px]">
              <li>
                <a
                  href="#"
                  className="text-sm sm:text-[15px] text-[#387ed1] hover:text-[#424242] underline decoration-[1.5px] underline-offset-[3px] leading-[1.6] transition-colors"
                >
                  Changes to Closing Auction Session (CAS) from December 7,
                  2026.
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm sm:text-[15px] text-[#387ed1] hover:text-[#424242] underline decoration-[1.5px] underline-offset-[3px] leading-[1.6] transition-colors"
                >
                  Commodities option contract expiry – October 2026
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links Box */}
          <div className="border border-[#eee] rounded-[3px] flex flex-col bg-white overflow-hidden">
            <div className="bg-[#f9f9f9] px-4 py-3 sm:px-[20px] sm:py-[14px] border-b border-[#eee]">
              <h3 className="text-[14.5px] sm:text-[15.5px] text-[#424242] font-medium">
                Quick links
              </h3>
            </div>

            <a
              href="#"
              className="block px-4 py-3 sm:px-[20px] sm:py-[14px] border-b border-[#eee] text-sm sm:text-[15px] text-[#387ed1] hover:text-[#424242] transition-colors"
            >
              1. Track account opening
            </a>
            <a
              href="#"
              className="block px-4 py-3 sm:px-[20px] sm:py-[14px] border-b border-[#eee] text-sm sm:text-[15px] text-[#387ed1] hover:text-[#424242] transition-colors"
            >
              2. Track segment activation
            </a>
            <a
              href="#"
              className="block px-4 py-3 sm:px-[20px] sm:py-[14px] border-b border-[#eee] text-sm sm:text-[15px] text-[#387ed1] hover:text-[#424242] transition-colors"
            >
              3. Intraday margins
            </a>
            <a
              href="#"
              className="block px-4 py-3 sm:px-[20px] sm:py-[14px] border-b border-[#eee] text-sm sm:text-[15px] text-[#387ed1] hover:text-[#424242] transition-colors"
            >
              4. Cometra Terminal user manual
            </a>
            <a
              href="#"
              className="block px-4 py-3 sm:px-[20px] sm:py-[14px] text-sm sm:text-[15px] text-[#387ed1] hover:text-[#424242] transition-colors"
            >
              5. Learn how to create a ticket
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Categories;