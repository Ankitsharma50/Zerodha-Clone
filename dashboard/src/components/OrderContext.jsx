import { createContext, useState } from "react";
import { useAsyncError } from "react-router-dom";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [orderType, setOrderType] = useState("BUY"); // 'BUY' or 'SELL'
  const [selectedStock, setSelectedStock] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const openOrderWindow = (stock, type) => {
    setSelectedStock(stock);
    setOrderType(type);
    setIsOpen(true);
  };

  const closeOrderWindow = () => {
    setIsOpen(false);
    setSelectedStock(null);
  };

  const triggerRefresh = () => {
    setRefreshKey((prevRefreshKey) => prevRefreshKey + 1);
  };

  return (
    <OrderContext.Provider
      value={{
        isOpen,
        selectedStock,
        orderType,
        setOrderType,
        openOrderWindow,
        closeOrderWindow,
        triggerRefresh,
        refreshKey,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};
