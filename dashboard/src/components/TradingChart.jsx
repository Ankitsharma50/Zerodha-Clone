import { useEffect, useRef, useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { createChart, CandlestickSeries } from "lightweight-charts";
import axiosInstance from "../axiosInstance.js";

const TradingChart = () => {
  const chartContainerRef = useRef(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { symbol } = useParams();
  const [searchParams] = useSearchParams();
  const exchange = searchParams.get("exchange") || "NSE";

  useEffect(() => {
    const container = chartContainerRef.current;
    if (!symbol || !exchange || !container) return;

    const isMobile = window.innerWidth < 640;

    const chart = createChart(container, {
      width: container.clientWidth,
      height: container.clientHeight,
      layout: {
        background: { type: "solid", color: "#ffffff" },
        textColor: "#333",
        fontSize: isMobile ? 10 : 12,
      },
      grid: {
        vertLines: { color: "#f0f3f6" },
        horzLines: { color: "#f0f3f6" },
      },
      rightPriceScale: {
        borderColor: "#D1D4DC",
        scaleMargins: { top: 0.1, bottom: 0.1 },
      },
      timeScale: {
        borderColor: "#D1D4DC",
        rightOffset: isMobile ? 2 : 5,
      },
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

        if (!response.data.data || response.data.data.length === 0) {
          setError("No historical data available for this stock.");
          return;
        }

        const sortedData = response.data.data.sort(
          (a, b) => new Date(a.time) - new Date(b.time),
        );
        candlestickSeries.setData(sortedData);

        const visibleCandles = window.innerWidth < 640 ? 30 : 60;
        const totalCandles = sortedData.length;
        chart.timeScale().setVisibleLogicalRange({
          from: Math.max(0, totalCandles - visibleCandles),
          to: totalCandles - 1,
        });
      } catch (err) {
        console.error("Error fetching chart data:", err);
        setError("Failed to load chart data. Check your backend server.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistoricalData();

    // Automatically sync chart width & height whenever the container resizes
    const resizeObserver = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      if (width > 0 && height > 0) {
        chart.applyOptions({
          width,
          height,
          layout: { fontSize: window.innerWidth < 640 ? 10 : 12 },
        });
      }
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
    };
  }, [symbol, exchange]);

  return (
    <div className="w-full bg-white border border-gray-200 shadow-sm rounded-md mb-4 overflow-hidden">
      <div className="px-3 py-2.5 sm:px-4 sm:py-3.5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
        <h2 className="text-base sm:text-xl font-semibold text-[#424242]">
          {symbol}{" "}
          <span className="text-xs sm:text-sm font-normal text-gray-500">
            {exchange}
          </span>
        </h2>
        <button
          onClick={() => navigate(-1)}
          className="text-gray-500 hover:text-[#ff5622f4] transition-colors cursor-pointer bg-transparent border-none p-1"
          title="Close chart"
        >
          <i className="fa-solid fa-xmark text-base sm:text-lg"></i>
        </button>
      </div>

      <div className="relative w-full p-2 sm:p-4">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10">
            <p className="text-xs sm:text-sm text-gray-500">
              Loading chart data...
            </p>
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10 px-4 text-center">
            <p className="text-xs sm:text-sm text-red-500">{error}</p>
          </div>
        )}
        {/* Responsive height container observed by ResizeObserver */}
        <div
          ref={chartContainerRef}
          className="w-full h-[320px] sm:h-[420px] lg:h-[520px]"
        />
      </div>
    </div>
  );
};

export default TradingChart;
