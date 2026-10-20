import { useRef, useContext } from "react";
import Draggable from "react-draggable";
import { OrderContext } from "./OrderContext";
import { styled } from "@mui/material/styles";
import Switch from "@mui/material/Switch";
import { red } from "@mui/material/colors";

//A custom Buy and Sell switch from Material UI
// const BuySellSwitch = styled(Switch)(({ theme }) => ({
//   width: 44,
//   height: 22,
//   padding: 0,
//   display: "flex",
//   "&:active": {
//     "& .MuiSwitch-thumb": {
//       width: 26,
//     },
//     "& .MuiSwitch-switchBase.Mui-checked": {
//       transform: "translateX(14px)",
//     },
//   },
//   "& .MuiSwitch-switchBase": {
//     padding: 2,
//     "&.Mui-checked": {
//       transform: "translateX(22px)",
//       color: "fff",
//       "& + .MuiSwitch-track": {
//         opacity: 0.4,
//         backgroundColor: "transparent",
//       },
//     },
//   },
//   "& .MuiSwitch-thumb": {
//     boxShadow: "0 2px 4px 0 rgba(0,0,0,0.2)",
//     width: 18,
//     height: 18,
//     borderRadius: 9,
//     backgroundColor: "#fff",
//     transition: theme.transitions.create(["width"], {
//       duration: 200,
//     }),
//   },
//   "& .MuiSwitch-track": {
//     borderRadius: 22 / 2,
//     backgroundColor: "transparent",
//     boxSizing: "border-box",
//     opacity : 0.8,
//     border: "2px solid white",
//   },
// }));

const BuySellSwitch = styled(Switch)(({ theme }) => ({
  width: 40,
  height: 20,
  padding: 0,
  display: "flex",
  "&:active": {
    "& .MuiSwitch-thumb": {
      width: 24,
    },
    "& .MuiSwitch-switchBase.Mui-checked": {
      transform: "translateX(20px)",
    },
  },
  "& .MuiSwitch-switchBase": {
    padding: 2,
    "&.Mui-checked": {
      transform: "translateX(20px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: "rgba(255, 255, 255, 0.3)",
        border: "none",
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "0 2px 4px 0 rgba(0,0,0,0.2)",
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#fff",
    transition: theme.transitions.create(["width"], {
      duration: 200,
    }),
  },
  "& .MuiSwitch-track": {
    borderRadius: 20 / 2,
    opacity: 1,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    boxSizing: "border-box",
    border: "none",
  },
}));

export default function OrderWindow() {
  const nodeRef = useRef(null);
  const { isOpen, closeOrderWindow, setOrderType, selectedStock, orderType } =
    useContext(OrderContext);
  if (!isOpen || !selectedStock) return null;

  const isBuy = orderType === "BUY";
  const themeColor = isBuy ? "bg-[#4184f3]" : "bg-[#ff5722]";
  const handleSwitchToggle = () => {
    const newOrderType = isBuy ? "SELL" : "BUY";
    setOrderType(newOrderType);
  };
  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".drag-header"
      bounds="body"
      defaultPosition={{ x: 520, y: 300 }}
    >
      <div
        ref={nodeRef}
        className="fixed top-0 left-0 z-50 w-full max-w-sm md:max-w-lg border-[0.5px] border-[#bbb] bg-white rounded-md shadow-lg overflow-hidden font-sans"
      >
        <div
          className={`drag-header w-full px-4 py-3 ${themeColor} text-white cursor-move flex justify-between`}
        >
          <p className="font-medium uppercase tracking-wide text-lg select-none">
            {orderType} {selectedStock.name}
          </p>
          <div>
            <BuySellSwitch onChange={handleSwitchToggle} />
          </div>
        </div>

        <div className="flex gap-4 p-4">
          <div className="flex-1 md:flex-none flex flex-col justify-center items-start">
            <label
              htmlFor="qty"
              className="mb-1.5 text-xs text-[#424242] md:text-sm"
            >
              Qty.
            </label>
            <input
              type="number"
              id="qty"
              placeholder="1"
              defaultValue="1"
              className="w-full px-3 py-2 border border-[#bbb] rounded-sm text-base text-[#424242] outline-none focus:border-[#4184f3] transition-colors md:w-[150px] md:h-[50px] md:px-[15px] md:py-[20px] md:text-xl"
            />
          </div>

          <div className="flex-1 md:flex-none flex flex-col justify-center items-start">
            <label
              htmlFor="price"
              className="mb-1.5 text-xs text-[#424242] md:text-sm"
            >
              Price ( ₹ )
            </label>
            <input
              type="number"
              id="price"
              defaultValue={selectedStock.price}
              step="0.05"
              className="w-full px-3 py-2 border border-[#bbb] rounded-sm text-base text-[#424242] outline-none focus:border-[#4184f3] transition-colors md:w-[150px] md:h-[50px] md:px-[15px] md:py-[20px] md:text-xl"
            />
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row md:justify-end gap-3 p-4 bg-[#f9f9f9] border-t border-[#eee]">
          <button
            className={`w-full md:w-[100px] py-2.5 ${themeColor} text-white rounded-sm font-medium text-base hover:opacity-85 transition-colors`}
          >
            {orderType}
          </button>
          <button
            onClick={closeOrderWindow}
            className="w-full md:w-[100px] py-2.5 bg-white border border-[#bbb] text-[#424242] rounded-sm font-medium text-base hover:bg-[#9b9b9b] hover:text-white transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </Draggable>
  );
}
