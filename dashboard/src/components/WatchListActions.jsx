import { BarChartOutlined, MoreHoriz } from "@mui/icons-material";
import { Tooltip, Grow } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useContext } from "react";
import { OrderContext } from "./OrderContext";
import axiosInstance from "../axiosInstance.js";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function WatchListActions({ stock }) {
  const { openOrderWindow, triggerRefresh } = useContext(OrderContext);

  const handleDelete = async (evt) => {
    evt.stopPropagation();
    try {
      const response = await axiosInstance.delete(`/api/watchlist/${stock.symbol}`);
      toast.success(response.data.message || "Removed from watchlist");
      triggerRefresh();
    } catch (err) {
      console.error("Delete error", err);
      toast.error(err.response?.data?.message || "Failed to remove stock"); 
    }
  };

  return (
    <span className="actions">
      <span>
        <Tooltip
          title="Buy (B)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="buy" onClick={() => openOrderWindow(stock, "BUY")}>
            Buy
          </button>
        </Tooltip>

        <Tooltip
          title="Sell (S)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button
            className="sell"
            onClick={() => openOrderWindow(stock, "SELL")}
          >
            Sell
          </button>
        </Tooltip>
        <Tooltip
          title="Delete (D)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="action" onClick={handleDelete}>
            <DeleteIcon className="icon" />
          </button>
        </Tooltip>

        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="action" onClick={(evt) => evt.stopPropagation()}>
            <Link to={`/chart/${stock.symbol}?exchange=${stock.exchange}`}><BarChartOutlined className="icon" /></Link>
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

export default WatchListActions;
