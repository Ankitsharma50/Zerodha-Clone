import { useState, useEffect } from "react";
import axiosInstance from "../axiosInstance.js";
import Menu from "./Menu";

const TopBar = ({ isWatchlistOpen, setIsWatchlistOpen }) => {
  const [niftyIndex, setNiftyIndex] = useState(0.0);
  const [sensexIndex, setSensexIndex] = useState(0.0);
  const [niftyPriceChange, setNiftyPriceChange] = useState(0.0);
  const [sensexPriceChange, setSensexPriceChange] = useState(0.0);
  const [niftyPercentageChange, setNiftyPercentageChange] = useState(0.0);
  const [sensexPercentageChange, setSensexPercentageChange] = useState(0.0);

  useEffect(() => {
    const getMarketIndices = async () => {
      try {
        const response = await axiosInstance.post("/api/quotes", {
          symbols: ["^NSEI", "^BSESN"],
        });

        const liveQuotes = response.data.data;

        // Find the specific objects from the array Yahoo returns
        const niftyData = liveQuotes.find((q) => q.symbol === "^NSEI");
        const sensexData = liveQuotes.find((q) => q.symbol === "^BSESN");

        if (niftyData) {
          setNiftyIndex(niftyData.regularMarketPrice || niftyData.price || 0);
          setNiftyPriceChange(
            niftyData.regularMarketChange || niftyData.change || 0,
          );
          setNiftyPercentageChange(
            niftyData.regularMarketChangePercent ||
              niftyData.changePercent ||
              0,
          );
        }

        if (sensexData) {
          setSensexIndex(
            sensexData.regularMarketPrice || sensexData.price || 0,
          );
          setSensexPriceChange(
            sensexData.regularMarketChange || sensexData.change || 0,
          );
          setSensexPercentageChange(
            sensexData.regularMarketChangePercent ||
              sensexData.changePercent ||
              0,
          );
        }
      } catch (error) {
        console.error("Error fetching market indices:", error);
      }
    };

    getMarketIndices();

    const intervalId = setInterval(getMarketIndices, 10000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="flex-col">
          <p className="index">NIFTY 50</p>
          <div className="flex gap-x-2">
            <p className="index-points">{niftyIndex} </p>
            <p className="percent">
              {niftyPriceChange >= 0 ? "+" : ""}
              {niftyPriceChange.toFixed(2)} (
              {niftyPercentageChange >= 0 ? "+" : ""}
              {niftyPercentageChange.toFixed(2)}%)
            </p>
          </div>
        </div>
        <div className="flex-col">
          <p className="index">SENSEX</p>
          <div className="flex gap-x-2">
            <p className="index-points">{sensexIndex}</p>
            <p className="percent">
              {sensexPriceChange >= 0 ? "+" : ""}
              {sensexPriceChange.toFixed(2)} (
              {sensexPercentageChange >= 0 ? "+" : ""}
              {sensexPercentageChange.toFixed(2)}%)
            </p>
          </div>
        </div>
      </div>

      <Menu
        isWatchlistOpen={isWatchlistOpen}
        setIsWatchlistOpen={setIsWatchlistOpen}
      />
    </div>
  );
};

export default TopBar;
