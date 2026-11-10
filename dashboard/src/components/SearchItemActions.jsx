import { MoreHoriz, Add } from "@mui/icons-material";
import { Tooltip, Grow } from "@mui/material";
import { useContext } from "react";
import { OrderContext } from "./OrderContext";

function SearchItemActions({ stock }) {
  const { openOrderWindow } = useContext(OrderContext);

  // This will be wired up to your backend in the next step
  const handleAddToWatchlist = (e) => {
    e.stopPropagation(); // Prevents the dropdown from closing when clicked
    console.log("Adding to watchlist:", stock.symbol);
  };

  return (
    // Uses the exact same .actions class that makes your original buttons float
    <span className="actions">
      <span>
        {/* ADD TO WATCHLIST BUTTON */}
        <Tooltip title="Add" placement="top" arrow TransitionComponent={Grow}>
          <button className="action" onClick={handleAddToWatchlist}>
            <Add className="icon" />
          </button>
        </Tooltip>

        {/* BUY BUTTON */}
        <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
          <button 
            className="buy" 
            onClick={(e) => {
              e.stopPropagation();
              openOrderWindow(stock, "BUY");
            }}
          >
            Buy
          </button>
        </Tooltip>

        {/* SELL BUTTON */}
        <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
          <button
            className="sell"
            onClick={(e) => {
              e.stopPropagation();
              openOrderWindow(stock, "SELL");
            }}
          >
            Sell
          </button>
        </Tooltip>

        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
}

export default SearchItemActions;