function Charges() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Table 1 */}
      <div className="w-full pt-12 sm:pt-16 lg:pt-20">
        <h2 className="text-xl sm:text-2xl font-medium text-[#424242] mb-4 sm:mb-5">
          Charges for account opening
        </h2>
        <div className="w-full overflow-x-auto border border-[#ddd] rounded-sm">
          <table className="w-full border-collapse text-xs sm:text-sm text-[#424242] leading-[1.7]">
            <thead>
              <tr className="text-left border-b border-[#ddd]">
                <th className="py-2.5 px-3 sm:py-3 sm:px-4 font-medium">
                  Type of account
                </th>
                <th className="py-2.5 px-3 sm:py-3 sm:px-4 font-medium whitespace-nowrap">
                  Charges
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                  Individual account
                </td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  <span className="inline-block py-[3px] px-[8px] sm:py-[4px] sm:px-[10px] bg-[#4caf50] text-[10px] sm:text-xs text-[#fff] rounded-sm">
                    FREE
                  </span>
                </td>
              </tr>
              <tr className="bg-[#fbfbfb]">
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">Minor account</td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  <span className="inline-block py-[3px] px-[8px] sm:py-[4px] sm:px-[10px] bg-[#4caf50] text-[10px] sm:text-xs text-[#fff] rounded-sm">
                    FREE
                  </span>
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">NRI account</td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  ₹ 500
                </td>
              </tr>
              <tr className="bg-[#fbfbfb]">
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">HUF account</td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                  <span className="inline-block py-[3px] px-[8px] sm:py-[4px] sm:px-[10px] bg-[#4caf50] text-[10px] sm:text-xs text-[#fff] rounded-sm">
                    FREE
                  </span>{" "}
                  (online) / ₹ 500 (offline)
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                  Partnership, LLP, and Corporate accounts (offline only)
                </td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  ₹ 500
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Table 2 */}
      <div className="w-full pt-12 sm:pt-16 lg:pt-20">
        <h2 className="text-xl sm:text-2xl font-medium text-[#424242] mb-4 sm:mb-5">
          Demat AMC (Annual Maintenance Charge)
        </h2>
        <div className="size-fit mt-3 sm:mt-4 mb-2 py-2 text-sm sm:text-base pl-[15px] pr-[20px] text-[#424242] bg-[#f6fafd] border-l-[4px] border-[#387ed1] rounded-xs">
          Free for first year*
        </div>
        <div>
          <p className="my-3 sm:my-4 py-1 text-xs text-[#424242]">
            From second year onwards, for BSDA accounts:
          </p>
        </div>
        <div className="w-full overflow-x-auto border border-[#ddd] rounded-sm">
          <table className="w-full border-collapse text-xs sm:text-sm text-[#424242] leading-[1.7]">
            <thead>
              <tr className="text-left border-b border-[#ddd]">
                <th className="py-2.5 px-3 sm:py-3 sm:px-4 font-medium">
                  Value of holdings
                </th>
                <th className="py-2.5 px-3 sm:py-3 sm:px-4 font-medium">AMC</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  Up to ₹4 lakh
                </td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                  <span className="inline-block py-[3px] px-[8px] sm:py-[4px] sm:px-[10px] bg-[#4caf50] text-[10px] sm:text-xs text-[#fff] rounded-sm">
                    FREE
                  </span>
                </td>
              </tr>
              <tr className="bg-[#fbfbfb]">
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  ₹4 lakh – ₹10 lakh
                </td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                  ₹100 per year + 18% GST, charged quarterly
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  Above ₹10 lakh
                </td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                  ₹300 per year + 18% GST, charged quarterly
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div>
          <p className="my-1 py-2 text-xs text-[#424242]">
            For a non-BSDA account, AMC is ₹300 per year + 18% GST, regardless
            of holdings value, charged quarterly.
          </p>
        </div>
        <div>
          <p className="my-1 py-2 text-xs text-[#424242]">
            To learn more about BSDA,&nbsp;
            <a
              href="/support"
              className="text-[#387ed1] font-medium hover:text-[#444]"
            >
              click here
            </a>
            . To learn more about AMC,&nbsp;
            <a
              href="/support"
              className="text-[#387ed1] font-medium hover:text-[#444]"
            >
              click here
            </a>
            .
          </p>
        </div>
        <div>
          <p className="my-1 py-2 text-xs text-[#424242] font-medium">
            *Resident individual accounts only.
          </p>
        </div>
      </div>

      {/* Table 3: Optional value added services */}
      <div className="w-full pt-12 sm:pt-16 lg:pt-20">
        <h2 className="text-xl sm:text-2xl font-medium text-[#424242] mb-4 sm:mb-5">
          Charges for optional value added services
        </h2>
        <div className="w-full overflow-x-auto border border-[#ddd] rounded-sm">
          <table className="w-full min-w-[460px] border-collapse text-xs sm:text-sm text-[#424242] leading-[1.7]">
            <thead>
              <tr className="text-left border-b border-[#ddd]">
                <th className="py-2.5 px-3 sm:py-3 sm:px-4 font-medium">
                  Service
                </th>
                <th className="py-2.5 px-3 sm:py-3 sm:px-4 font-medium">
                  Billing Frequency
                </th>
                <th className="py-2.5 px-3 sm:py-3 sm:px-4 font-medium">
                  Charges
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ddd]">
              <tr>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  Tickertape
                </td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                  Monthly / Quarterly / Annual
                </td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  Free: 0 | Pro: 249/699/2399
                </td>
              </tr>
              <tr className="bg-[#fbfbfb]">
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  Smallcase
                </td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                  Per transaction
                </td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  Buy & Invest More: ₹ 100
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  Sensibull
                </td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4">
                  Monthly / Quarterly / Annual
                </td>
                <td className="py-2.5 px-3 sm:py-3 sm:px-4 whitespace-nowrap">
                  <span className="inline-block py-[3px] px-[8px] sm:py-[4px] sm:px-[10px] bg-[#4caf50] text-[10px] sm:text-xs text-[#fff] rounded-sm">
                    FREE
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Charges;
