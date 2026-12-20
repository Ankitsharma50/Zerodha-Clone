import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const PositionsChart = ({ positions = [], height = 260 }) => {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 640);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const labels = positions.map((pos) => `${pos.name} (${pos.product})`);
  const pnlValues = positions.map((pos) => {
    const qty = Number(pos.qty) || 0;
    const avg = Number(pos.avg) || 0;
    const ltp = Number(pos.price) || avg;
    return Number(((ltp - avg) * qty).toFixed(2));
  });

  const barColors = pnlValues.map((val) => (val >= 0 ? "#29b966" : "#ff2c2c"));
  const hoverColors = pnlValues.map((val) => (val >= 0 ? "#219653" : "#e01e3c"));

  const data = {
    labels,
    datasets: [
      {
        label: "Intraday P&L (₹)",
        data: pnlValues,
        backgroundColor: barColors,
        hoverBackgroundColor: hoverColors,
        borderRadius: 4,
        maxBarThickness: isMobile ? 18 : 24,
      },
    ],
  };

  const options = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const val = ctx.raw || 0;
            const sign = val >= 0 ? "+" : "-";
            return ` ${sign}₹${Math.abs(val).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
            })}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: (ctx) => (ctx.tick.value === 0 ? "#9ca3af" : "#f3f4f6"),
          lineWidth: (ctx) => (ctx.tick.value === 0 ? 1.5 : 1),
        },
        ticks: {
          font: { size: isMobile ? 9 : 11 },
          maxTicksLimit: isMobile ? 5 : 8,
          callback: (value) => `₹${value}`,
        },
      },
      y: {
        grid: { display: false },
        ticks: {
          font: { size: isMobile ? 10 : 12, weight: "500" },
          color: "#444",
        },
      },
    },
  };

  if (positions.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-md p-4 sm:p-6 text-center text-xs sm:text-sm text-gray-400">
        No active positions to chart.
      </div>
    );
  }

  const chartHeight = isMobile ? Math.min(height, 210) : height;

  return (
    <div className="bg-white border border-gray-200 rounded-md p-3 sm:p-4 shadow-sm">
      <p className="text-xs sm:text-sm font-medium text-[#444] mb-3">
        <i className="fa-solid fa-chart-bar text-[#666]"></i>&nbsp;&nbsp;Positions P&L
      </p>
      <div className="relative w-full" style={{ height: `${chartHeight}px` }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default PositionsChart;