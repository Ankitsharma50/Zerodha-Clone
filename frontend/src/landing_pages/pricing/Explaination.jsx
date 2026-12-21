function Explaination() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Charges Explained Section */}
      <div className="w-full pt-12 sm:pt-16 lg:pt-20 pb-5">
        <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] text-[#424242] mb-6 sm:mb-10 font-medium">
          Charges explained
        </h2>

        {/* 2-Column Flex Container */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-x-12 lg:gap-x-20">
          {/* ================= LEFT COLUMN ================= */}
          <div className="flex-1 flex flex-col gap-y-6 sm:gap-y-8">
            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Securities/Commodities transaction tax
              </h3>
              <p className="text-xs text-[#666] leading-[1.8] mb-3 sm:mb-4">
                Tax by the government when transacting on the exchanges. Charged
                as above on both buy and sell sides when trading equity
                delivery. Charged only on selling side when trading intraday or
                on F&O.
              </p>
              <p className="text-xs text-[#666] leading-[1.8]">
                When trading at Cometra, STT/CTT can be a lot more than the
                brokerage we charge. Important to keep a tab.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Transaction/Turnover Charges
              </h3>
              <p className="text-xs text-[#666] leading-[1.8] mb-3 sm:mb-4">
                Charged by exchanges (NSE, BSE, MCX) on the value of your
                transactions.
              </p>
              <p className="text-xs text-[#666] leading-[1.8] mb-3 sm:mb-4">
                BSE has revised transaction charges in XC, XD, XT, Z and ZP
                groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups
                have been merged into a new group X w.e.f 01.12.2017)
              </p>
              <p className="text-xs text-[#666] leading-[1.8] mb-3 sm:mb-4">
                BSE has revised transaction charges in SS and ST groups to
                ₹1,00,000 per crore of gross turnover.
              </p>
              <p className="text-xs text-[#666] leading-[1.8] mb-3 sm:mb-4">
                BSE has revised transaction charges for group A, B and other non
                exclusive scrips (non-exclusive scrips from group E, F, FC, G,
                GC, W, T) at ₹375 per crore of turnover on flat rate basis
                w.e.f. December 1, 2022.
              </p>
              <p className="text-xs text-[#666] leading-[1.8]">
                BSE has revised transaction charges in M, MT, TS and MS groups
                to ₹275 per crore of gross turnover.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Call & trade
              </h3>
              <p className="text-xs text-[#666] leading-[1.8]">
                Additional charges of ₹50 per order for orders placed through a
                dealer at Cometra including auto square off orders.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Stamp charges
              </h3>
              <p className="text-xs text-[#666] leading-[1.8]">
                Stamp charges by the Government of India as per the Indian Stamp
                Act of 1899 for transacting in instruments on the stock
                exchanges and depositories.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                NRI brokerage charges
              </h3>
              <ul className="text-xs text-[#666] leading-[1.8] list-disc pl-4 space-y-1">
                <li>
                  For a non-PIS account, 0.5% or ₹50 per executed order for
                  equity and F&O (whichever is lower).
                </li>
                <li>
                  For a PIS account, 0.5% or ₹200 per executed order for equity
                  (whichever is lower).
                </li>
                <li>
                  ₹500 + GST as yearly account maintenance charges (AMC)
                  charges.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Account with debit balance
              </h3>
              <p className="text-xs text-[#666] leading-[1.8]">
                Accounts with a debit balance will be charged an additional ₹20
                per executed order.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Charges for Investor's Protection Fund Trust (IPFT) by NSE
              </h3>
              <ul className="text-xs text-[#666] leading-[1.8] list-disc pl-4 space-y-1">
                <li>
                  Equity and Futures - ₹0.01 per crore + GST of the traded
                  value.
                </li>
                <li>
                  Options - ₹0.01 per crore + GST traded value (premium value).
                </li>
                <li>
                  Currency - ₹0.05 per lakh + GST of turnover for Futures and ₹2
                  per lakh + GST of premium for Options.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Margin Trading Facility (MTF)
              </h3>
              <ul className="text-xs text-[#666] leading-[1.8] list-disc pl-4 space-y-1">
                <li>
                  MTF Interest: 0.04% per day (₹40 per lakh) on the funded
                  amount. The interest is applied from T+1 day until the day MTF
                  stocks are sold.
                </li>
                <li>
                  MTF Brokerage: 0.3% or Rs. 20/executed order, whichever is
                  lower.
                </li>
                <li>
                  MTF pledge charge: ₹15 + GST per pledge and unpledge request
                  per ISIN.
                </li>
              </ul>
            </div>
          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <div className="flex-1 flex flex-col gap-y-6 sm:gap-y-8">
            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                GST
              </h3>
              <p className="text-xs text-[#666] leading-[1.8]">
                Tax levied by the government on the services rendered. 18% of (
                brokerage + SEBI charges + transaction charges)
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                SEBI Charges
              </h3>
              <p className="text-xs text-[#666] leading-[1.8]">
                Charged at ₹10 per crore + GST by Securities and Exchange Board
                of India for regulating the markets.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                DP (Depository participant) charges
              </h3>
              <p className="text-xs text-[#666] leading-[1.8] mb-3 sm:mb-4">
                ₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Cometra fee + ₹2.34 GST)
                is charged on the trading account ledger when stocks are sold,
                irrespective of quantity.
              </p>
              <p className="text-xs text-[#666] leading-[1.8] mb-3 sm:mb-4">
                Female demat account holders (as first holder) will enjoy a
                discount of ₹0.25 per transaction on the CDSL fee.
              </p>
              <p className="text-xs text-[#666] leading-[1.8]">
                Debit transactions of mutual funds & bonds get an additional
                discount of ₹0.25 on the CDSL fee.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Pledging charges
              </h3>
              <p className="text-xs text-[#666] leading-[1.8]">
                ₹30 + GST per pledge request per ISIN.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                AMC (Account maintenance charges)
              </h3>
              <p className="text-xs text-[#666] leading-[1.8] mb-3 sm:mb-4">
                Free for the first year on all new resident individual accounts.
              </p>
              <p className="text-xs text-[#666] leading-[1.8] mb-3 sm:mb-4">
                For BSDA demat account: Zero charges if the holding value is
                less than ₹4,00,000. To learn more about BSDA,{" "}
                <a
                  href="/support"
                  className="text-[#387ed1] hover:text-[#424242]"
                >
                  Click here
                </a>
              </p>
              <p className="text-xs text-[#666] leading-[1.8]">
                For non-BSDA demat accounts: ₹300/year + 18% GST charged
                quarterly (90 days). To learn more about AMC,{" "}
                <a
                  href="/support"
                  className="text-[#387ed1] hover:text-[#424242]"
                >
                  Click here
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Corporate action order charges
              </h3>
              <p className="text-xs text-[#666] leading-[1.8]">
                ₹20 plus GST will be charged for OFS / buyback / takeover /
                delisting orders placed through Cometra Analytics.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Off-market transfer charges
              </h3>
              <p className="text-xs text-[#666] leading-[1.8]">
                ₹25 per transaction.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Physical CMR request
              </h3>
              <p className="text-xs text-[#666] leading-[1.8]">
                First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST
                for subsequent requests.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Payment gateway charges
              </h3>
              <p className="text-xs text-[#666] leading-[1.8]">
                ₹9 + GST (Not levied on transfers done via UPI)
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Delayed Payment Charges
              </h3>
              <p className="text-xs text-[#666] leading-[1.8]">
                Interest is levied at 18% a year or 0.05% per day on the debit
                balance in your trading account.{" "}
                <a
                  href="/support"
                  className="text-[#387ed1] hover:text-[#424242]"
                >
                  Learn more
                </a>
                .
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
                Trading using 3-in-1 account with block functionality
              </h3>
              <ul className="text-xs text-[#666] leading-[1.8] list-disc pl-4 space-y-1">
                <li>Delivery & MTF Brokerage: 0.5% per executed order.</li>
                <li>Intraday Brokerage: 0.05% per executed order.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-10 sm:mt-12">
          <h3 className="text-sm sm:text-base text-[#424242] mb-2 font-medium">
            Disclaimer
          </h3>
          <p className="text-xs text-[#666] leading-[1.8]">
            For Delivery based trades, a minimum of ₹0.01 will be charged per
            contract note. Clients who opt to receive physical contract notes
            will be charged ₹20 per contract note plus courier charges.
            Brokerage will not exceed the rates specified by SEBI and the
            exchanges. All statutory and regulatory charges will be levied at
            actuals. Brokerage is also charged on expired, exercised, and
            assigned options contracts. Free investments are available only for
            our retail individual clients. Companies, Partnerships, Trusts, and
            HUFs need to pay 0.1% or ₹20 (whichever is less) as delivery
            brokerage. A brokerage of 0.25% of the contract value will be
            charged for contracts where physical delivery happens. For netted
            off positions in physically settled contracts, a brokerage of 0.1%
            will be charged.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Explaination;