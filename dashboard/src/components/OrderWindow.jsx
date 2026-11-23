import { useRef, useContext, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Draggable from "react-draggable";
import { OrderContext } from "./OrderContext";
import { styled } from "@mui/material/styles";
import Switch from "@mui/material/Switch";
import axiosInstance from "../axiosInstance.js";
import toast from "react-hot-toast";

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
  const {
    isOpen,
    closeOrderWindow,
    setOrderType,
    selectedStock,
    orderType,
    triggerRefresh,
  } = useContext(OrderContext);
  const [price, setPrice] = useState(0);
  const [qty, setQty] = useState(1);
  const [product, setProduct] = useState("CNC");

  useEffect(() => {
    if (!selectedStock) return;

    setQty(1);

    if (selectedStock.price) {
      setPrice(selectedStock.price);
    } else {
      const fetchPrice = async () => {
        try {
          const response = await axiosInstance.post("/api/quotes", {
            symbols: [`${selectedStock.symbol}.NS`],
          });
          const liveData = response.data.data[0];
          setPrice(liveData?.regularMarketPrice || liveData?.price || 0);
        } catch (error) {
          console.error("Failed to fetch live price:", error);
          setPrice(0);
        }
      };
      fetchPrice();
    }
  }, [selectedStock]);

  if (!isOpen || !selectedStock) {
    return null;
  }

  const isBuy = orderType === "BUY";
  const themeColor = isBuy ? "bg-[#4184f3]" : "bg-[#ff5722]";

  const handleSwitchToggle = () => {
    const newOrderType = isBuy ? "SELL" : "BUY";
    setOrderType(newOrderType);
  };

  const handleOrderClick = async (evt) => {
    evt.preventDefault();
    const buyData = {
      name: selectedStock.symbol.replace(".NS", "").replace(".BO", ""),
      qty: Number(qty),
      price: Number(price),
      mode: orderType,
      product: product,
    };

    const loadingToast = toast.loading(`Placing ${orderType} order...`);

    try {
      const endPoint = orderType === "BUY" ? "buy" : "sell";
      const response = await axiosInstance.post(
        `/neworder/${endPoint}`,
        buyData,
      );
      toast.dismiss(loadingToast);
      closeOrderWindow();
      toast.success(
        response.data.message || `${orderType} order placed successfully`,
      );
      triggerRefresh();
    } catch (err) {
      toast.dismiss(loadingToast);
      const errorMessage =
        err.response?.data?.message || "Something went wrong!";
      toast.error(errorMessage);
      console.error("Trade Failed:\n", err);
    }
  };

  return createPortal(
    <Draggable
      nodeRef={nodeRef}
      handle=".drag-header"
      bounds="body"
      defaultPosition={{
        x: window.innerWidth > 640 ? 520 : 10,
        y: window.innerWidth > 640 ? 300 : 80,
      }}
    >
      <div
        ref={nodeRef}
        className="fixed top-0 left-0 z-[9999] w-[94%] max-w-sm md:max-w-lg border-[0.5px] border-[#bbb] bg-white rounded-md shadow-lg overflow-hidden font-sans mx-auto"
      >
        <form onSubmit={handleOrderClick}>
          <div
            className={`drag-header w-full px-4 py-3 ${themeColor} text-white cursor-move flex justify-between`}
          >
            <p className="font-medium uppercase tracking-wide text-lg select-none">
              {orderType}{" "}
              {selectedStock.symbol.replace(".NS", "").replace(".BO", "")}
            </p>
            <div>
              <BuySellSwitch onChange={handleSwitchToggle} />
            </div>
          </div>
          <div className="flex gap-6 px-4 pt-4">
            <label className="flex items-center gap-1.5 text-sm text-[#424242] cursor-pointer">
              <input
                type="radio"
                name="product"
                value="MIS"
                className="cursor-pointer"
                checked={product === "MIS"}
                onChange={(e) => setProduct(e.target.value)}
              />
              Intraday (MIS)
            </label>
            <label className="flex items-center gap-1.5 text-sm text-[#424242] cursor-pointer">
              <input
                type="radio"
                name="product"
                value="CNC"
                className="cursor-pointer"
                checked={product === "CNC"}
                onChange={(e) => setProduct(e.target.value)}
              />
              Longterm (CNC)
            </label>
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
                name="qty"
                type="number"
                id="qty"
                value={qty}
                min="1"
                className="w-full px-3 py-2 border border-[#bbb] rounded-sm text-base text-[#424242] outline-none focus:border-[#4184f3] transition-colors md:w-[150px] md:h-[50px] md:px-[15px] md:py-[20px] md:text-xl"
                onChange={(evt) => {
                  setQty(evt.target.value);
                }}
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
                name="price"
                type="number"
                id="price"
                value={price}
                step="0.05"
                className="w-full px-3 py-2 border border-[#bbb] rounded-sm text-base text-[#424242] outline-none focus:border-[#4184f3] transition-colors md:w-[150px] md:h-[50px] md:px-[15px] md:py-[20px] md:text-xl"
                onChange={(evt) => {
                  setPrice(evt.target.value);
                }}
              />
            </div>
          </div>

          <div className="w-full flex flex-col md:flex-row md:justify-end gap-3 p-4 bg-[#f9f9f9] border-t border-[#eee]">
            <button
              className={`w-full md:w-[100px] py-2.5 ${themeColor} text-white rounded-sm font-medium text-base hover:opacity-85 transition-colors`}
              type="submit"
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
        </form>
      </div>
    </Draggable>,
    document.body,
  );
}
