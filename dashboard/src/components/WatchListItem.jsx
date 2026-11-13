import { useState } from "react";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import WatchListActions from "./WatchListActions.jsx";

function WatchListItem({ stock }) {
  const [showWatchListActions, setShowWatchListActions] = useState(false);

  const handleMouseEnter = (evt) => {
    setShowWatchListActions(true);
  };

  const handleMouseExit = (evt) => {
    setShowWatchListActions(false);
  };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseExit}>
      <div className="item flex justify-between items-center w-full">
        <p className={`text-sm font-normal ${stock.isDown ? "down" : "up"}`}>
          {stock.symbol.replace(".NS", "").replace(".BO", "")}
        </p>
        
        <div className="itemInfo flex items-center gap-1">
          <span className="text-xs text-[#888] w-16 text-right">
            {stock.isDown ? "" : "+"}
            {typeof stock.change === "number" ? stock.change.toFixed(2) : 0}&#8377;
          </span>

          <span className="percent w-16 text-right text-xs">
            {stock.isDown ? "" : "+"}
            {typeof stock.changePercent === "number" ? stock.changePercent.toFixed(2) : 0}%
          </span>
          
          <span className="w-4 flex justify-center">
            {stock.isDown ? (
              <KeyboardArrowDown className="down" fontSize="small" />
            ) : (
              <KeyboardArrowUp className="up" fontSize="small" />
            )}
          </span>
          
          <span className={`price w-16 text-right font-normal ${stock.isDown ? "down" : "up"}`}>
            {typeof stock.price === "number" ? stock.price.toFixed(2) : stock.price}
          </span>
        </div>
      </div>
      {showWatchListActions && <WatchListActions stock={stock} />}
    </li>
  );
}
export default WatchListItem;