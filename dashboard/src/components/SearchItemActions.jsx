import { MoreHoriz, Add } from "@mui/icons-material";
import { Tooltip, Grow } from "@mui/material";
import { useContext } from "react";
import { OrderContext } from "./OrderContext";
import axiosInstance from "../axiosInstance";
import toast from "react-hot-toast";

function SearchItemActions({ stock }) {
  const { openOrderWindow, triggerRefresh } = useContext(OrderContext);

  const handleAddToWatchlist = async (evt) => {
    evt.stopPropagation(); // Prevents the dropdown from closing when clicked
    try {
      console.log("Adding to watchlist:", stock);
      const response = await axiosInstance.post("/api/watchlist",stock);
      toast.success(response.data.message || "Successfully added to Watchlist");
      triggerRefresh();
    } catch (err) {
      toast.error(err.response.data.message || "Not able to add the stock");
    }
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
        <Tooltip
          title="Buy (B)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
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
        <Tooltip
          title="Sell (S)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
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
