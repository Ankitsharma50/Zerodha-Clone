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
              alt="Cometra Logo"
              className="w-28 sm:w-32 mb-4"
            />
            <p className="text-xs sm:text-[13px] text-[#666] mb-4 leading-relaxed">
              © 2010 - 2026, Cometra Broking Ltd.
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
              <a href="https://play.google.com/store/apps/details?id=com.cometra.kite3&hl=en_IN">
                <img
                  src="/assets/googlePlayBadge.svg"
                  alt="playstore_img"
                  className="h-9 sm:h-10 w-auto hover:opacity-85"
                />
              </a>
              <a href="https://apps.apple.com/in/app/cometra-kite-trade-invest/id1449453802">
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
                  Cometra Cares (CSR)
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#387ed1]">
                  Cometra.tech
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
        
        {/* Project Disclaimer Section */}
        <div className="text-[11px] sm:text-xs text-[#666] leading-relaxed pt-6 border-t border-gray-200 text-center space-y-2">
          <p className="font-medium text-[#424242]">
            © 2026 <span className="text-[#387ed1]">Cometra</span> · Independent
            full-stack web development project.
          </p>
          <p className="max-w-3xl mx-auto">
            Started as a Zerodha clone built to test my web development skills
            and later renamed to Cometra. Some pages may still resemble Zerodha,
            so please do not confuse this site with Zerodha Broking Ltd. or any
            of its affiliated apps. All accounts, balances, holdings, and orders
            are simulated using virtual data only — do not enter real brokerage
            credentials.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;