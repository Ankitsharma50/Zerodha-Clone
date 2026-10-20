import { createContext, useState } from 'react';

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [orderType, setOrderType] = useState('BUY'); // 'BUY' or 'SELL'
  const [selectedStock, setSelectedStock] = useState(null);

  const openOrderWindow = (stock, type) => {
    setSelectedStock(stock);
    setOrderType(type);
    setIsOpen(true);
  };

  const closeOrderWindow = () => {
    setIsOpen(false);
    setSelectedStock(null);
  };

  return (
    <OrderContext.Provider value={{ isOpen, selectedStock, orderType, setOrderType, openOrderWindow, closeOrderWindow }}>
      {children}
    </OrderContext.Provider>
  );
};