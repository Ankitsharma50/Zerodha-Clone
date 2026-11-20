import { useEffect, useRef, useState } from "react";
import {
  useParams,
  useSearchParams,
  useNavigate,
  Link,
} from "react-router-dom";
import { createChart, CandlestickSeries } from "lightweight-charts";
import axiosInstance from "../axiosInstance.js";

const TradingChart = () => {
  const chartContainerRef = useRef();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Added error state

  const { symbol } = useParams();
  const [searchParams] = useSearchParams();
  const exchange = searchParams.get("exchange") || "NSE";

  useEffect(() => {
    if (!symbol || !exchange) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: "solid", color: "#f3f4f6" },
        textColor: "#333",
      },
      autoSize: true,
      grid: {
        vertLines: { color: "#e5e7eb" },
        horzLines: { color: "#e5e7eb" },
      },
      timeScale: { borderColor: "#D1D4DC" },
    });

    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#26a69a",
      downColor: "#ef5350",
      borderVisible: false,
      wickUpColor: "#26a69a",
      wickDownColor: "#ef5350",
    });

    const fetchHistoricalData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axiosInstance.get(
          `/api/historical/${symbol}?exchange=${exchange}`,
        );

        // Safety check if Yahoo returns empty data
        if (!response.data.data || response.data.data.length === 0) {
          setError("No historical data available for this stock.");
          return;
        }

        const sortedData = response.data.data.sort(
          (a, b) => new Date(a.time) - new Date(b.time),
        );
        candlestickSeries.setData(sortedData);

        // Wait a tiny fraction of a second before fitting content to ensure canvas is painted
        setTimeout(() => {
          const totalCandles = sortedData.length;
          chart.timeScale().setVisibleLogicalRange({
            from: Math.max(0, totalCandles - 60),
            to: totalCandles - 1,
          });
        }, 100);
      } catch (err) {
        console.error("Error fetching chart data:", err);
        setError("Failed to load chart data. Check your backend server.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistoricalData();
    return () => chart.remove();
  }, [symbol, exchange]);

  return (
    <div className="h-full min-h-[500px] flex flex-col bg-white border border-gray-200 shadow-sm rounded-md mb-6">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
        <h2 className="text-xl font-semibold">
          {symbol}{" "}
          <span className="text-sm font-normal text-gray-500">{exchange}</span>
        </h2>
        <button
          onClick={() => navigate(-1)}
          className="text-gray-500 hover:text-[#ff5622f4] transition-colors cursor-pointer bg-transparent border-none"
          title="Close chart"
        >
          <i className="fa-solid fa-xmark fa-lg"></i>
        </button>
      </div>

      {/* Forced the container to fill all available space */}
      <div className="flex-1 relative w-full h-full p-4">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
            <p className="text-gray-500">Loading chart data...</p>
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
            <p className="text-red-500">{error}</p>
          </div>
        )}
        {/* The actual div the chart mounts to must be w-full and h-full */}
        <div ref={chartContainerRef} className="w-full h-full" />
      </div>
    </div>
  );
};

export default TradingChart;
