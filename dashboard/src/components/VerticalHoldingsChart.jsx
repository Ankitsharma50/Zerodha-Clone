import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export function VerticalHoldingsChart({ data }) {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 640);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          boxWidth: isMobile ? 10 : 12,
          font: { size: isMobile ? 10 : 12 },
        },
      },
      title: {
        display: true,
        text: "Holdings Stock Prices (₹)",
        font: { size: isMobile ? 12 : 14, weight: "500" },
        color: "#444",
      },
    },
    scales: {
      x: {
        ticks: {
          font: { size: isMobile ? 9 : 11 },
          maxRotation: isMobile ? 45 : 0,
          autoSkip: true,
        },
      },
      y: {
        ticks: {
          font: { size: isMobile ? 9 : 11 },
          maxTicksLimit: isMobile ? 5 : 8,
        },
      },
    },
  };

  return (
    <div className="bg-white border border-gray-200 rounded-md p-3 sm:p-4 shadow-sm mt-6">
      <div className="relative w-full h-[240px] sm:h-[300px] lg:h-[340px]">
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}