function Footer() {
  return (
    <footer className="bg-[#fbfbfb] border-t border-gray-200 pt-8 sm:pt-10 pb-6 sm:pb-8 mt-12 sm:mt-20">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section: Logo, Socials, and Link Columns */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 mb-10">
          {/* Column 1: Logo and Socials */}
          <div className="col-span-2 md:col-span-4">
            <img
              src="/assets/logo.svg"
              alt="Zerodha Logo"
              className="w-28 sm:w-32 mb-4"
            />
            <p className="text-xs sm:text-[13px] text-[#666] mb-4 leading-relaxed">
              © 2010 - 2026, Zerodha Broking Ltd.
              <br />
              All rights reserved.
            </p>

            {/* Social Icons Row 1 */}
            <div className="flex flex-wrap gap-4 mb-4 text-[#666] text-base sm:text-lg">
              <a href="#" className="hover:text-[#387ed1]">
                <i className="fa-brands fa-x-twitter"></i>
              </a>
              <a href="#" className="hover:text-[#387ed1]">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="#" className="hover:text-[#387ed1]">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="hover:text-[#387ed1]">
                <i className="fa-brands fa-linkedin"></i>
              </a>
            </div>

            {/* Social Icons Row 2 */}
            <div className="flex flex-wrap gap-4 mb-6 text-[#666] text-base sm:text-lg border-b border-gray-300 pb-4 w-fit">
              <a href="#" className="hover:text-[#387ed1]">
                <i className="fa-brands fa-youtube"></i>
              </a>
              <a href="#" className="hover:text-[#387ed1]">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
              <a href="#" className="hover:text-[#387ed1]">
                <i className="fa-brands fa-telegram"></i>
              </a>
            </div>

            <div className="flex flex-wrap justify-start items-center gap-3 sm:gap-4">
              <a href="https://play.google.com/store/apps/details?id=com.zerodha.kite3&hl=en_IN">
                <img
                  src="/assets/googlePlayBadge.svg"
                  alt="playstore_img"
                  className="h-9 sm:h-10 w-auto hover:opacity-85"
                />
              </a>
              <a href="https://apps.apple.com/in/app/zerodha-kite-trade-invest/id1449453802">
                <img
                  src="/assets/appstoreBadge.svg"
                  alt="applestore_img"
                  className="h-9 sm:h-10 w-auto hover:opacity-85"
                />
              </a>
            </div>
          </div>

          {/* Column 2: Account */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-base sm:text-lg lg:text-[20px] text-[#424242] font-medium mb-3 sm:mb-4">
              Account
            </h3>
            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-[#666] font-normal">
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Open demat account
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Minor demat account
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  NRI demat account
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  HUF demat account
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Commodity
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Dematerialisation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Fund transfer
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  MTF
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-base sm:text-lg lg:text-[20px] text-[#424242] font-medium mb-3 sm:mb-4">
              Support
            </h3>
            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-[#666] font-normal">
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Contact us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Support portal
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  How to file a complaint?
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Status of your complaints
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Bulletin
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Circular
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Z-Connect blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Downloads
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-base sm:text-lg lg:text-[20px] text-[#424242] font-medium mb-3 sm:mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-[#666] font-normal">
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Philosophy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Press & media
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Zerodha Cares (CSR)
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Zerodha.tech
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Open source
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Referral program
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Quick links */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-base sm:text-lg lg:text-[20px] text-[#424242] font-medium mb-3 sm:mb-4">
              Quick links
            </h3>
            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-[#666] font-normal">
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Upcoming IPOs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Brokerage charges
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Market holidays
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Economic calendar
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Calculators
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Markets
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Sectors
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Gift Nifty
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Text Section */}
        <div className="text-[11px] sm:text-xs text-[#666] leading-relaxed space-y-3 pt-6 border-t border-gray-200 break-words">
          <p>
            Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI
            Registration no.: INZ000031633 CDSL/NSDL: Depository services
            through Zerodha Broking Limited – SEBI Registration no.:
            IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address:
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>
          <p>
            Procedure to file a complaint on SEBI SCORES/SMARTODR: Register on
            SCORES portal & SMARTODR. Mandatory details for filing complaints on
            SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits:
            Effective Communication, Speedy redressal of grievances
          </p>
          <p>
            <a href="#" className="text-[#387ed1] hover:text-[#424242]">
              Smart Online Dispute Resolution
            </a>{" "}
            |{" "}
            <a href="#" className="text-[#387ed1] hover:text-[#424242]">
              Grievances Redressal Mechanism
            </a>{" "}
            |{" "}
            <a href="#" className="text-[#387ed1] hover:text-[#424242]">
              Project Jagrook by SEBI
            </a>
          </p>
          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>
          <p>
            Attention investors: 1) Stock brokers can accept securities as
            margins from clients only by way of pledge in the depository system
            w.e.f September 01, 2020. 2) Update your e-mail and phone number
            with your stock broker / depository participant and receive OTP
            directly from depository on your e-mail and/or mobile number to
            create pledge. 3) Check your securities / MF / bonds in the
            consolidated account statement issued by NSDL/CDSL every month.
          </p>
          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers/depository
            participants. Receive information of your transactions directly from
            Exchange/Depositories on your mobile/email at the end of the day.
            Issued in the interest of investors. KYC is one time exercise while
            dealing in securities markets - once KYC is done through a SEBI
            registered intermediary (broker, DP, Mutual Fund etc.), you need not
            undergo the same process again when you approach another
            intermediary." Dear Investor, if you are subscribing to an IPO,
            there is no need to issue a cheque. Please write the Bank account
            number and sign the IPO application form to authorize your bank to
            make payment in case of allotment. In case of non allotment the
            funds will remain in your bank account. As a business we don't give
            stock tips, and have not authorized anyone to trade on behalf of
            others. If you find anyone claiming to be part of Zerodha and
            offering such services, please{" "}
            <a href="#" className="text-[#387ed1] hover:text-[#424242]">
              create a ticket here
            </a>
            .
          </p>
        </div>

        {/* Bottom Horizontal Links */}
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs sm:text-[13px] text-[#666] font-medium mt-8 pt-4">
          <a href="#" className="hover:text-[#387ed1]">
            NSE
          </a>
          <a href="#" className="hover:text-[#387ed1]">
            BSE
          </a>
          <a href="#" className="hover:text-[#387ed1]">
            MCX
          </a>
          <a href="#" className="hover:text-[#387ed1]">
            MSEI
          </a>
          <a href="#" className="hover:text-[#387ed1]">
            Terms & conditions
          </a>
          <a href="#" className="hover:text-[#387ed1]">
            Policies & procedures
          </a>
          <a href="#" className="hover:text-[#387ed1]">
            Privacy policy
          </a>
          <a href="#" className="hover:text-[#387ed1]">
            Disclosure
          </a>
          <a href="#" className="hover:text-[#387ed1]">
            For investor's attention
          </a>
          <a href="#" className="hover:text-[#387ed1]">
            Investor charter
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;