import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../axiosInstance.js";
import WatchListItem from "./WatchListItem.jsx";
import SearchResultItem from "./SearchResultItem.jsx";
import { defaultWatchlist } from "../data/constants.js";
import debounce from "lodash.debounce";

const WatchList = () => {
  const [liveData, setLiveData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const fetchWatchList = async () => {
      try {
        const response = await axiosInstance.post("/api/quotes", {
          symbols: defaultWatchlist,
        });
        setLiveData(response.data.data);
      } catch (err) {
        console.error("Error in fetching live watchlist data\n", err);
      }
    };
    fetchWatchList();
  }, []);

  // 1. Debounced Search Function
  const fetchSearchResults = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    try {
      const response = await axiosInstance.get(`/search?q=${query}`);
      setSearchResults(response.data.data);
    } catch (error) {
      console.error("Search API error:", error);
    }
  };

  const debouncedSearch = useCallback(debounce(fetchSearchResults, 300), []);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setShowDropdown(true);
    debouncedSearch(e.target.value);
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg: infy, bse, nifty fut weekly, gold mcx"
          className="search"
          value={searchQuery}
          onChange={handleSearchChange}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
          onFocus={() => setShowDropdown(true)}
        />
        <span className="counts">{liveData.length} / 50</span>

        {/* 2. The Light-Themed Absolute Positioned Dropdown */}
        {showDropdown && searchResults.length > 0 && (
          <ul className="list absolute top-[50px] left-0 w-full bg-white border border-gray-200 shadow-lg z-50 max-h-80 overflow-y-auto">
            {searchResults.map((stock, index) => (
              // Use the new dedicated search component here
              <SearchResultItem stock={stock} key={index} />
            ))}
          </ul>
        )}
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
