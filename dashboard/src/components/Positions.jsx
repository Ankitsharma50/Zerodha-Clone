import { useState, useEffect, useContext } from "react";
import axiosInstance from "../axiosInstance.js";
import { OrderContext } from "./OrderContext.jsx";
import PositionsChart from "./PositionsChart.jsx";

const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);
  const { refreshKey } = useContext(OrderContext);

  useEffect(() => {
    const fetchLivePositions = async () => {
      try {
        // Fetch static positions from MongoDB
        const dbResponse = await axiosInstance.get("/allPositions");
        const dbPositions = dbResponse.data;

        if (dbPositions.length === 0) {
          setAllPositions([]);
          return;
        }

        // Format symbols for Yahoo Finance
        const symbols = dbPositions.map((stock) => `${stock.name}.NS`);

        // Fetch live prices
        const liveResponse = await axiosInstance.post("/api/quotes", {
          symbols,
        });

        const liveQuotes = liveResponse.data.data;

        // Merge live prices into database positions
        const mergedPositions = dbPositions.map((stock) => {
          const liveData = liveQuotes.find(
            (quote) => quote.symbol === `${stock.name}.NS`,
          );

          const livePrice =
            liveData?.regularMarketPrice || liveData?.price || stock.price;

          return {
            ...stock,
            price: livePrice,
          };
        });

        // Update state
        setAllPositions(mergedPositions);
      } catch (error) {
        console.error("Error fetching live positions:\n", error);
      }
    };

    fetchLivePositions(); // Fetch immediately when component mount or when refreshKey changes

    // set 10-sec auto-refresh
    const intervalId = setInterval(() => {
      fetchLivePositions();
    }, 10000);

    // Clean up the interval when the component unmounts or before re-running
    return () => clearInterval(intervalId);
  }, [refreshKey]);

  const totalPnL = allPositions.reduce((acc, stock) => {
    const currentPrice = stock.price || 0;
    const currentAvg = stock.avg || 0;
    return acc + (currentPrice - currentAvg) * stock.qty;
  }, 0);

  return (
    <>
      <h3 className="text-xl font-thin text-[#424242] px-4 py-4">
        Positions ({allPositions.length})
      </h3>
      <div className="order-table mb-5 overflow-x-auto">
        <table className="w-full min-w-[580px] table-fixed border-t-[0.5px] border-[#eee]">
          <thead className="border-b-[0.5px] border-[#eee] h-[50px]">
            <tr>
              <th className="w-[12%] !text-left pl-4 pr-2 font-normal text-[13px] text-[#9b9b9b]">
                Product
              </th>
              <th className="w-[28%] !text-left pl-0 pr-4 font-normal text-[13px] text-[#9b9b9b]">
                Instrument
              </th>
              <th className="w-[10%] !text-right px-4 font-normal text-[13px] text-[#9b9b9b]">
                Qty.
              </th>
              <th className="w-[15%] !text-right px-4 font-normal text-[13px] text-[#9b9b9b]">
                Avg.
              </th>
              <th className="w-[10%] !text-right px-4 font-normal text-[13px] text-[#9b9b9b]">
                LTP
              </th>
              <th className="w-[15%] !text-right px-4 font-normal text-[13px] text-[#9b9b9b]">
                P&L
              </th>
              <th className="w-[10%] !text-right px-4 font-normal text-[13px] text-[#9b9b9b]">
                Chg.
              </th>
            </tr>
          </thead>
          <tbody>
            {allPositions.map((stock, index) => {
              // 1. Fallback the price to 0 if it is undefined or null
              const currentPrice = stock.price || 0;

              // 2. Fallback the avg to 0 if it is undefined or null
              const currentAvg = stock.avg || 0;

              // 3. Now the math is perfectly safe from crashing
              const pnl = (currentPrice - currentAvg) * stock.qty;
              const isProfit = pnl >= 0.0;

              const isShort = stock.qty < 0;
              const netChgPercent =
                currentAvg > 0
                  ? (
                      ((isShort
                        ? currentAvg - currentPrice
                        : currentPrice - currentAvg) /
                        currentAvg) *
                      100
                    ).toFixed(2)
                  : "0.00";
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = Number(netChgPercent) < 0 ? "loss" : "profit";

              const qtyClass =
                stock.qty > 0
                  ? "text-blue-500"
                  : stock.qty < 0
                    ? "loss"
                    : "text-gray-400";

              const isMIS = stock.product === "MIS";

              return (
                <tr
                  key={index}
                  className="border-b-[0.5px] border-[#eee] hover:bg-[#f9f9f9] h-[55px]"
                >
                  <td className="!text-left pl-4 pr-2">
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                        isMIS
                          ? "bg-blue-50 text-[#4184f3] border border-blue-200"
                          : "bg-gray-100 text-gray-600 border border-gray-200"
                      }`}
                    >
                      {stock.product || "MIS"}
                    </span>
                  </td>
                  <td className="!text-left pl-0 pr-4 text-sm text-[#424242]">
                    {stock.name}
                  </td>

                  <td className={`!text-right px-4 text-sm ${qtyClass}`}>
                    {stock.qty}
                  </td>

                  <td className="!text-right px-4 text-sm text-[#424242]">
                    {currentAvg.toFixed(2)}
                  </td>

                  <td className="!text-right px-4 text-sm text-[#424242]">
                    {currentPrice.toFixed(2)}
                  </td>

                  <td className={`!text-right px-4 text-sm ${profClass}`}>
                    {isProfit ? "+" : ""}
                    {pnl.toFixed(2)}
                  </td>
                  <td className={`!text-right px-4 text-sm ${dayClass}`}>
                    {isProfit ? "+" : ""}
                    {netChgPercent}%
                  </td>
                </tr>
              );
            })}
          </tbody>

          <tfoot>
            <tr className="h-[60px] border-b-[0.5px] border-[#eee]">
              <td colSpan="4"></td>
              <td className="!text-right px-4 text-[15px] text-[#424242] !font-medium">
                Total
              </td>
              <td
                className={`!text-right px-4 text-[15px] ${totalPnL >= 0 ? "profit" : "loss"}`}
              >
                {totalPnL >= 0 ? "+" : ""}
                {totalPnL.toFixed(2)}
              </td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
      <PositionsChart positions={allPositions} height={240} />
    </>
  );
};

export default Positions;
