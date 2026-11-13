import { useState, useEffect, useCallback, useContext } from "react";
import axiosInstance from "../axiosInstance.js";
import WatchListItem from "./WatchListItem.jsx";
import SearchResultItem from "./SearchResultItem.jsx";
import { OrderContext } from "./OrderContext.jsx";
import debounce from "lodash.debounce";

const WatchList = () => {
  const [liveData, setLiveData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const { refreshKey } = useContext(OrderContext);

  useEffect(() => {
    const fetchWatchListSymbols = async () => {
      try {
        const response = await axiosInstance.get("/api/watchlist");
        const userWatchlistItems = response.data.data;
        return userWatchlistItems;
      } catch (err) {
        console.error("Error in fetching symbols from user's watchlist.\n",err);
      }
    };

    const fetchWatchList = async () => {
      try {
        
        const userWatchlistItems = await fetchWatchListSymbols();
        const symbols = userWatchlistItems.map((stock) => {
          return stock.symbol + (stock.exchange === "NSE" ? ".NS" : ".BO");
        });

        const liveQuotesResponse = await axiosInstance.post("/api/quotes", {
          symbols: symbols,
        });

        const liveQuotes = liveQuotesResponse.data.data;
        console.log("Live quotes:\n",liveQuotes);
        const mergedData = userWatchlistItems.map((dbStock) => {
          console.log(`${dbStock.symbol}${dbStock.exchange === "NSE" ? ".NS" : ".BO"}`);
          const quote = liveQuotes.find(q => q.symbol === `${dbStock.symbol}${dbStock.exchange === "NSE" ? ".NS" : ".BO"}`);
          return {
            ...dbStock,
            price: quote ? quote.price : "N/A",
            change: quote ? quote.change : 0,
            changePercent: quote ? quote.changePercent : 0,
            isDown : quote ? quote.change < 0 : false,
          }
        });
        setLiveData(mergedData);
      } catch (err) {
        console.error("Error in fetching live watchlist data\n", err);
      }
    };
    fetchWatchList();
  }, [refreshKey]);

  // Debounced Search Function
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
        <i className="fa-solid fa-magnifying-glass fa-sm ml-4 w-auto border-0.5 border-[#6b6b6b] text-[#6b6b6b]"></i>
        <input
          type="text"
          name="stock_search_field"
          id="search"
          autoComplete="off"
          placeholder="Search eg: infy, bse, nifty fut weekly, gold mcx"
          className="search"
          value={searchQuery}
          onChange={handleSearchChange}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
          onFocus={() => setShowDropdown(true)}
        />
        <span className="counts">{liveData.length} / 50</span>

        {/* The Light-Themed Absolute Positioned Dropdown */}
        {showDropdown && searchResults.length > 0 && (
          <ul className="list absolute top-[50px] left-0 w-full bg-white border border-gray-200 shadow-lg z-50 max-h-80 overflow-y-auto">
            {searchResults.map((stock, index) => (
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
