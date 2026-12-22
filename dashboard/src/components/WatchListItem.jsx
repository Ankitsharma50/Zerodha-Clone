import { useState } from "react";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import WatchListActions from "./WatchListActions.jsx";

function WatchListItem({ stock }) {
  const [showWatchListActions, setShowWatchListActions] = useState(false);
const canHover = () => window.matchMedia("(hover: hover)").matches;

  const handleMouseEnter = () => {
    if (canHover()) setShowWatchListActions(true);
  };

  const handleMouseExit = () => {
    if (canHover()) setShowWatchListActions(false);
  };

  const handleItemClick = (e) => {
    if (
      e.target.closest("button") ||
      e.target.closest("a") ||
      e.target.closest(".actions")
    ) {
      return;
    }
    if (!canHover()) {
      setShowWatchListActions((prev) => !prev);
    }
  };

  return (
    <li
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseExit}
      onClick={handleItemClick}
    >
      <div className="item flex justify-between items-center gap-2 w-full">
        <p
          className={`min-w-0 flex-1 truncate text-xs sm:text-sm font-normal ${
            stock.isDown ? "down" : "up"
          }`}
        >
          {stock.symbol.replace(".NS", "").replace(".BO", "")}
        </p>

        <div className="itemInfo flex items-center gap-1 shrink-0 whitespace-nowrap">
          <span className="watchlist-change-raw text-xs text-[#888] w-auto min-w-[50px] sm:w-16 text-right">
            {stock.isDown ? "" : "+"}
            {typeof stock.change === "number" ? stock.change.toFixed(2) : 0}
            &#8377;
          </span>

          <span className="percent w-auto min-w-[46px] sm:w-16 text-right text-[11px] sm:text-xs">
            {stock.isDown ? "" : "+"}
            {typeof stock.changePercent === "number"
              ? stock.changePercent.toFixed(2)
              : 0}
            %
          </span>

          <span className="w-4 flex justify-center shrink-0">
            {stock.isDown ? (
              <KeyboardArrowDown className="down" fontSize="small" />
            ) : (
              <KeyboardArrowUp className="up" fontSize="small" />
            )}
          </span>

          <span
            className={`price w-auto min-w-[52px] sm:w-16 text-right text-xs sm:text-sm font-normal ${
              stock.isDown ? "down" : "up"
            }`}
          >
            {typeof stock.price === "number"
              ? stock.price.toFixed(2)
              : stock.price}
          </span>
        </div>
      </div>
      {showWatchListActions && <WatchListActions stock={stock} />}
    </li>
  );
}

export default WatchListItem;