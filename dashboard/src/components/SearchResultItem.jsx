import { useState } from "react";
import SearchItemActions from "./SearchItemActions.jsx";

function SearchResultItem({ stock }) {
  const [showWatchListActions, setShowWatchListActions] = useState(false);

  const handleMouseEnter = (evt) => {
    setShowWatchListActions(true);
  };

  const handleMouseExit = (evt) => {
    setShowWatchListActions(false);
  };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseExit}>
      {/* Removed the manual px-4 py-2 padding to let your original CSS control the height */}
      <div className="item flex justify-between items-center w-full">
        
        {/* LEFT SIDE: Symbol and Name grouped tightly together with a small gap */}
        <div className="flex items-center gap-3 overflow-hidden">
          <p className="text-sm font-normal text-[#424242] shrink-0">
            {stock.symbol}
          </p>
          <span className="text-[11px] text-[#9b9b9b] truncate">
            {stock.name}
          </span>
        </div>
        
        {/* RIGHT SIDE: Exchange badge pushed to the edge */}
        <div className="itemInfo flex items-center justify-end shrink-0 ml-2">
          <span className="text-[9px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded border border-gray-200">
            {stock.exchange}
          </span>
        </div>
      </div>
      
      {showWatchListActions && <SearchItemActions stock={stock} />}
    </li>
  );
}

export default SearchResultItem;