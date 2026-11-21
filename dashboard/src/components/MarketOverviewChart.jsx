import { useEffect, useRef, useState } from "react";
import { createChart, AreaSeries } from "lightweight-charts";
import axiosInstance from "../axiosInstance.js";

const MarketOverviewChart = ({ defaultSymbol = "NIFTY 50", height = 240 }) => {
  const chartContainerRef = useRef();
  const [selectedIndex, setSelectedIndex] = useState(defaultSymbol);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Map display names to Yahoo Finance index symbols
  const indexMap = {
    "NIFTY 50": "^NSEI",
    SENSEX: "^BSESN",
  };

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: "solid", color: "#ffffff" },
        textColor: "#666666",
      },
      autoSize: true,
      grid: {
        vertLines: { color: "#f3f4f6" },
        horzLines: { color: "#f3f4f6" },
      },
      rightPriceScale: { borderColor: "#e5e7eb" },
      timeScale: { borderColor: "#e5e7eb" },
    });

    const areaSeries = chart.addSeries(AreaSeries, {
      lineColor: "#4184f3",
      topColor: "rgba(56, 126, 209, 0.25)",
      bottomColor: "rgba(56, 126, 209, 0.0)",
      lineWidth: 2,
    });

    const fetchIndexData = async () => {
      try {
        setLoading(true);
        setError(null);
        const querySymbol = encodeURIComponent(indexMap[selectedIndex] || selectedIndex);
        const response = await axiosInstance.get(`/api/historical/${querySymbol}`);

        const rawData = response.data?.data || [];
        if (rawData.length === 0) {
          setError("No market data available.");
          return;
        }

        // Convert OHLC data to { time, value } for AreaSeries
        const areaData = rawData
          .sort((a, b) => new Date(a.time) - new Date(b.time))
          .map((candle) => ({
            time: candle.time,
            value: Number(candle.close),
          }));

        areaSeries.setData(areaData);
        chart.timeScale().fitContent();
      } catch (err) {
        console.error("Error fetching market overview:", err);
        setError("Failed to load market overview.");
      } finally {
        setLoading(false);
      }
    };

    fetchIndexData();

    return () => chart.remove();
  }, [selectedIndex]);

  return (
    <div className="bg-white border border-gray-200 rounded-md p-4 shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <p className="text-sm font-medium text-[#444]">
          <i className="fa-solid fa-chart-line text-[#666]"></i>&nbsp;&nbsp;Market Overview
        </p>
        <div className="flex gap-2">
          {Object.keys(indexMap).map((name) => (
            <button
              key={name}
              onClick={() => setSelectedIndex(name)}
              className={`px-2.5 py-1 text-xs rounded-sm cursor-pointer transition-colors ${
                selectedIndex === name
                  ? "bg-[#387ed1] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-full" style={{ height: `${height}px` }}>
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10">
            <p className="text-xs text-gray-500">Loading {selectedIndex}...</p>
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
            <p className="text-xs text-red-500">{error}</p>
          </div>
        )}
        <div ref={chartContainerRef} className="w-full h-full" />
      </div>
    </div>
  );
};

export default MarketOverviewChart;