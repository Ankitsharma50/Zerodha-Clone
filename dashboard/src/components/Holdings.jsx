import { useState, useEffect, useContext } from "react";
import axiosInstance from "../axiosInstance.js";
import { VerticalHoldingsChart } from "./VerticalHoldingsChart.jsx";
import { OrderContext } from "./OrderContext.jsx";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const { refreshKey } = useContext(OrderContext);

  useEffect(() => {
    const fetchLiveHoldings = async () => {
      try {
        const dbResponse = await axiosInstance.get("/allHoldings");
        const dbHoldings = dbResponse.data;

        if (dbHoldings.length === 0) {
          setAllHoldings([]);
          return;
        }

        const symbols = dbHoldings.map((stock, index) => {
          return `${stock.name}.NS`;
        });

        const liveResponse = await axiosInstance.post("/api/quotes", {
          symbols,
        });
        const liveQuotes = liveResponse.data.data;
        console.log(liveQuotes);

        // Merge the live prices into the database holdings
        const mergedHoldings = dbHoldings.map((stock) => {
          // Find matching live quote
          const liveData = liveQuotes.find(
            (quote) => quote.symbol === `${stock.name}.NS`,
          );

          const livePrice =
            liveData?.regularMarketPrice || liveData?.price || stock.price;

          // Inject live values into the stock object
          return {
            ...stock,
            price: Number(livePrice),
            dayChangePercent: liveData?.changePercent || 0,
            isDown: liveData?.isDown || false,
          };
        });

        console.log(mergedHoldings);
        setAllHoldings(mergedHoldings);
      } catch (err) {
        console.error("Error fetching live holdings:\n", err);
      }
    };

    // Fetch immediately when component mount or when refreshKey changes
    fetchLiveHoldings();

    // Set a 10-sec auto refresh
    const intervalId = setInterval(() => {
      fetchLiveHoldings();
    }, 10000);

    // Clean up the interval when the component unmounts or before re-running
    return () => clearInterval(intervalId);
  }, [refreshKey]);

  /* Calculate Total Investment (Avg Cost * Qty) */
  const totalInvestment = allHoldings.reduce((accumulator, stock) => {
    return accumulator + stock.avg * stock.qty;
  }, 0);

  /* Calculate Current Value (Current Price * Qty) */
  const currentValue = allHoldings.reduce((accumulator, stock) => {
    return accumulator + stock.price * stock.qty;
  }, 0);

  /* Calculate Total P&L and Net Portfolio Percentage */
  const totalPnL = currentValue - totalInvestment;
  const pnlPercentage =
    totalInvestment > 0 ? (totalPnL / totalInvestment) * 100 : 0;

  /* Determine CSS class for green/red text */
  const pnlClass = totalPnL >= 0 ? "profit" : "loss";
  const pnlSign = totalPnL >= 0 ? "+" : "";

  /* Optional: A quick helper function to format numbers with Indian commas (₹ 1,00,000.00) */
  const formatNumber = (num) => {
    return num.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const labels = allHoldings.map((stock) => stock.name);
  const chartData = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(65, 132, 243, 0.75)",
      },
    ],
  };

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>
      <div className="order-table overflow-x-auto">
        <table className="min-w-[560px]">
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.map((stock, index) => {
              const qty = Number(stock.qty);
              const avg = Number(stock.avg);
              const ltp = Number(stock.price);

              const totalCost = avg * qty;
              const currVal = ltp * qty;
              const pnl = currVal - totalCost;

              const isProfit = pnl >= 0;
              const profClass = isProfit ? "profit" : "loss";

              // Net Change % (total return)
              const netChange = totalCost > 0 ? (pnl / totalCost) * 100 : 0;

              // Day Change % (Market's daily movement)
              const dayChange = Number(stock.dayChangePercent).toFixed(2);
              const dayClass = stock.isDown ? "loss" : "profit";

              return (
                <tr key={index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{currVal.toFixed(2)}</td>
                  <td className={profClass}>{pnl.toFixed(2)}</td>
                  <td className={profClass}>{netChange.toFixed(2)}%</td>
                  <td className={dayClass}>{dayChange}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            {formatNumber(totalInvestment).split(".")[0]}.
            <span>{formatNumber(totalInvestment).split(".")[1]}</span>
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            {formatNumber(currentValue).split(".")[0]}.
            <span>{formatNumber(currentValue).split(".")[1]}</span>
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={pnlClass}>
            {formatNumber(totalPnL)} ({pnlSign}
            {pnlPercentage.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>
      <VerticalHoldingsChart data={chartData} />
    </>
  );
};

export default Holdings;
