import { useState } from "react";
import {KeyboardArrowDown, KeyboardArrowUp} from '@mui/icons-material';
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
        <div className="item">
            <p className={stock.isDown ?  "down" : "up"}>{stock.name}</p>
            <div className="itemInfo">
                <span className="percent">
                    {stock.percent}
                </span>
                &nbsp;
                {stock.isDown ? (<KeyboardArrowDown className="down" />) : (<KeyboardArrowUp className="up" />)}
                &nbsp;
                <span className="price">{stock.price}</span>
            </div>
        </div>
        {showWatchListActions && <WatchListActions uid={stock.name}/>}
    </li>
  );
}
export default WatchListItem;
