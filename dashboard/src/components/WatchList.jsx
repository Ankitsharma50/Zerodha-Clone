import { useState, useEffect } from "react";
import axiosInstance from "../axiosInstance.js";
import { watchlist } from "../data/data.js";
import WatchListItem from "./WatchListItem.jsx";
import { defaultWatchlist } from "../data/constants.js";

const WatchList = () => {
  const [liveData, setLiveData] = useState([]);
  useEffect(() => {
    const fetchWatchList = async () => {
      try {
        const response = await axiosInstance.post("/api/quotes", {
          symbols: defaultWatchlist,
        });
        setLiveData(response.data.data);
        console.log(liveData);
      } catch (err) {
        console.error("Error in fetching live watchlist data\n", err);
      }
    };
    fetchWatchList();
  }, []);

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {liveData.length} / 50</span>
      </div>

      <ul className="list">
        {liveData.map((stock, index) => {
          return <WatchListItem stock={stock} key={index} />;
        })}
      </ul>
    </div>
  );
};

export default WatchList;
