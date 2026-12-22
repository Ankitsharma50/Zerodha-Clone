import { useEffect, useState, useContext } from "react";
import axiosInstance from "../axiosInstance.js";
import { OrderContext } from "./OrderContext.jsx";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import MarketOverviewChart from "./MarketOverviewChart.jsx";
import PositionsChart from "./PositionsChart.jsx";

ChartJS.register(ArcElement, Tooltip, Legend);

const formatCompact = (num) => {
  const abs = Math.abs(num);
  const sign = num < 0 ? "-" : "";

  if (abs >= 10000000) return `${sign}${(abs / 10000000).toFixed(2)}Cr`;
  if (abs >= 100000) return `${sign}${(abs / 100000).toFixed(2)}L`;
  if (abs >= 1000) return `${sign}${(abs / 1000).toFixed(2)}k`;
  return `${sign}${abs.toFixed(2)}`;
};

const Summary = () => {
  const [walletBalance, setWalletBalance] = useState(0);
  const [holdings, setHoldings] = useState([]);
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { refreshKey } = useContext(OrderContext);

  useEffect(() => {
    const fetchSummaryData = async () => {
      try {
        const [walletRes, holdingsRes, positionsRes] = await Promise.all([
          axiosInstance.get("/wallet"),
          axiosInstance.get("/allHoldings"),
          axiosInstance.get("/allPositions"),
        ]);

        if (walletRes.data?.success) {
          setWalletBalance(Number(walletRes.data.balance) || 0);
        }

        const dbHoldings = Array.isArray(holdingsRes.data)
          ? holdingsRes.data
          : [];

        if (dbHoldings.length > 0) {
          const symbols = dbHoldings.map((stock) => `${stock.name}.NS`);
          const liveResponse = await axiosInstance.post("/api/quotes", {
            symbols,
          });
          const liveQuotes = liveResponse.data?.data || [];

          const mergedHoldings = dbHoldings.map((stock) => {
            const liveData = liveQuotes.find(
              (quote) => quote.symbol === `${stock.name}.NS`,
            );
            const livePrice =
              liveData?.regularMarketPrice || liveData?.price || stock.price;

            return {
              ...stock,
              price: Number(livePrice),
            };
          });

          setHoldings(mergedHoldings);
        } else {
          setHoldings([]);
        }

        setPositions(Array.isArray(positionsRes.data) ? positionsRes.data : []);
      } catch (err) {
        console.error("Error fetching summary data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSummaryData();

    const intervalId = setInterval(() => {
      fetchSummaryData();
    }, 30000);

    return () => clearInterval(intervalId);
  }, [refreshKey]);

  // Equity calculations
  const marginsUsed = positions.reduce(
    (sum, pos) => sum + Math.abs(Number(pos.qty) || 0) * (Number(pos.avg) || 0),
    0,
  );
  const openingBalance = walletBalance + marginsUsed;

  // Holdings calculations
  const totalInvestment = holdings.reduce(
    (sum, item) => sum + (Number(item.avg) || 0) * (Number(item.qty) || 0),
    0,
  );
  const currentValue = holdings.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 0),
    0,
  );
  const totalPnL = currentValue - totalInvestment;
  const pnlPercent =
    totalInvestment > 0 ? (totalPnL / totalInvestment) * 100 : 0;
  const isProfit = totalPnL >= 0;

  if (loading) {
    return (
      <div className="username">
        <h6>Hi, {localStorage.getItem("username") || "User"}!</h6>
        <hr className="divider" />
        <p className="text-sm text-gray-500 mt-4">
          Loading portfolio summary...
        </p>
      </div>
    );
  }

  const chartLabels = [];
  const chartDataValues = [];
  const generateMutedColors = (count) => {
    const colors = [];
    for (let i = 0; i < count; i++) {
      // Golden angle approximation (137.5 deg) for distinct hues
      const hue = Math.round((i * 137.5) % 360);
      // Muted saturation (45-55%) and balanced lightness (50%) for fintech look
      colors.push(`hsl(${hue}, 50%, 52%)`);
    }
    return colors;
  };

  holdings.forEach((stock) => {
    const stockCurrentVal =
      (Number(stock.price) || 0) * (Number(stock.qty) || 0);
    if (stockCurrentVal > 0) {
      chartLabels.push(stock.name);
      chartDataValues.push(stockCurrentVal);
    }
  });

  const assignedColors = generateMutedColors(chartLabels.length);
  const doughnutData = {
    labels: chartLabels.length > 0 ? chartLabels : ["No Holdings"],
    datasets: [
      {
        data: chartDataValues.length > 0 ? chartDataValues : [1],
        backgroundColor:
          chartDataValues.length > 0 ? assignedColors : ["#e5e7eb"],
        borderWidth: 1,
        borderColor: "#ffffff",
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 12,
          font: {
            size: 11,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            if (chartDataValues.length === 0) return " No active holdings";
            const value = context.raw || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage =
              total > 0 ? ((value / total) * 100).toFixed(1) : 0;
            return ` ₹${value.toLocaleString("en-IN", { minimumFractionDigits: 2 })} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <>
      <div className="username">
        <h6>Hi, {localStorage.getItem("username") || "User"}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p className="text-[#444]">
            <i className="fa-sharp fa-solid fa-chart-pie text-[#666]"></i>
            &nbsp;&nbsp;Equity
          </p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{formatCompact(walletBalance)}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{formatCompact(marginsUsed)}</span>
            </p>
            <p>
              Opening balance <span>{formatCompact(openingBalance)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p className="text-[#444]">
            <i className="fa-solid fa-briefcase text-[#666]"></i>
            &nbsp;&nbsp;Holdings ({holdings.length})
          </p>
        </span>

        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-16">
          <div className="data">
            <div className="first">
              <h3 className={isProfit ? "profit" : "loss"}>
                {formatCompact(totalPnL)}{" "}
                <small>
                  {isProfit ? "+" : ""}
                  {pnlPercent.toFixed(2)}%
                </small>
              </h3>
              <p>P&L</p>
            </div>
            <hr />

            <div className="second">
              <p>
                Current Value <span>{formatCompact(currentValue)}</span>
              </p>
              <p>
                Investment <span>{formatCompact(totalInvestment)}</span>
              </p>
            </div>
          </div>

          <div className="w-full max-w-[320px] h-[240px] mx-auto lg:mx-0 shrink-0 relative flex items-center justify-center">
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>

        <hr className="divider" />
      </div>
      <MarketOverviewChart defaultSymbol="NIFTY 50" height={240} />
    </>
  );
};

export default Summary;
