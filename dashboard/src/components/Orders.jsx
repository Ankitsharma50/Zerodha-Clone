import axiosInstance from "../axiosInstance.js";
import { useState, useEffect, useContext } from "react";
import { OrderContext } from "./OrderContext.jsx";

const isToday = (dateString) => {
  if (!dateString) return false;
  const orderDate = new Date(dateString);
  const today = new Date();
  return (
    orderDate.getDate() === today.getDate() &&
    orderDate.getMonth() === today.getMonth() &&
    orderDate.getFullYear() === today.getFullYear()
  );
};

const formatDateTime = (dateString, showDate = false) => {
  if (!dateString) return "--";
  const date = new Date(dateString);
  const options = showDate
    ? {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }
    : {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
  return date.toLocaleString("en-IN", options);
};

const Orders = () => {
  const [allOrders, setAllOrders] = useState([]);
  const { refreshKey } = useContext(OrderContext);
  const [ordersTabState, setOrdersTabState] = useState("today"); // "all" || "today"

  useEffect(() => {
    // The interceptor will add the baseURL : "http://localhost:8080/"
    axiosInstance
      .get("/allOrders")
      .then((response) => {
        const orders = response.data;
        const sortedOrders = orders.sort(
          (orderA, orderB) =>
            new Date(orderB.createdAt) - new Date(orderA.createdAt),
        );
        setAllOrders(response.data);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        console.log("Orders request completed");
      });
  }, [refreshKey]);

  const todaysOrders = allOrders.filter((order) => {
    return isToday(order.createdAt);
  });
  const displayedOrders = ordersTabState === "all" ? allOrders : todaysOrders;

  return (
    <div className="max-w-6xl h-fit">
      <div className="max-w flex justify-between items-end">
        <h3 className="text-xl font-thin text-[#424242] px-2.5 py-5">
          Orders ({displayedOrders.length})
        </h3>
        <button
          onClick={() =>
            setOrdersTabState((prev) => (prev === "today" ? "all" : "today"))
          }
          className="w-[110px] h-[30px] my-5 flex items-center justify-center text-xs font-medium rounded-sm bg-[#f4f4f4] text-[#424242] border border-[#bbb] hover:bg-[#eaeaea] cursor-pointer transition-colors"
        >
          {ordersTabState === "today"
            ? `Show all orders`
            : `Show today's (${todaysOrders.length})`}
        </button>
      </div>

      {displayedOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-[#a8a8a8]">
          <p className="text-lg">
            {ordersTabState === "today"
              ? `You haven't placed any orders today`
              : `You haven't placed any orders yet`}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] h-max border-t-[0.5px] border-b-[0.5px] border-[#ddd] table-auto border-collapse">
            <thead className="h-[42px] sm:h-[50px] border-b-[0.5px] border-[#ddd]">
              <tr>
                <th className="py-2 px-2 sm:py-3 sm:px-3 text-xs sm:text-base font-semibold text-[#bbb] text-left">
                  Time
                </th>
                <th className="py-2 px-2 sm:py-3 text-xs sm:text-base font-semibold text-[#bbb] text-center">
                  Type
                </th>
                <th className="py-2 px-2 sm:py-3 text-xs sm:text-base font-semibold text-[#bbb] text-center">
                  Instrument
                </th>
                <th className="py-2 px-2 sm:py-3 text-xs sm:text-base font-semibold text-[#bbb] text-center">
                  Product
                </th>
                <th className="py-2 px-2 sm:py-3 text-xs sm:text-base font-semibold text-[#bbb] text-center">
                  Qty
                </th>
                <th className="py-2 px-2 sm:py-3 text-xs sm:text-base font-semibold text-[#bbb] text-center">
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              {displayedOrders.map((order, index) => {
                const orderName = order.name;
                const orderType = order.mode;
                const orderQty = order.qty;
                const orderPrice = order.price;
                const orderProduct = order.product;
                const orderTime = formatDateTime(
                  order.createdAt,
                  ordersTabState === "all",
                );
                return (
                  <tr
                    key={index}
                    className="border-b-[0.5px] border-[#eee] hover:bg-gray-50"
                  >
                    <td className="py-2 px-2 sm:py-3 sm:px-4 text-xs sm:text-sm text-[#9b9b9b] text-left whitespace-nowrap">
                      {orderTime}
                    </td>
                    <td
                      className={`py-2 px-2 sm:py-3 text-xs sm:text-sm text-center font-medium ${orderType === "BUY" ? "text-[#5F98DA]" : "text-[#FF794E]"}`}
                    >
                      {orderType}
                    </td>
                    <td className="py-2 px-2 sm:py-3 text-xs sm:text-sm text-[#424242] text-center whitespace-nowrap">
                      {orderName}
                    </td>
                    <td className="py-2 px-2 sm:py-3 text-xs sm:text-sm text-[#424242] text-center">
                      <span
                        className={`text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                          orderProduct === "MIS"
                            ? "bg-blue-50 text-[#4184f3] border border-blue-200"
                            : "bg-gray-100 text-gray-600 border border-gray-200"
                        }`}
                      >
                        {orderProduct || "CNC"}
                      </span>
                    </td>
                    <td className="py-2 px-2 sm:py-3 text-xs sm:text-sm text-[#424242] text-center">
                      {orderQty}
                    </td>
                    <td className="py-2 px-2 sm:py-3 text-xs sm:text-sm text-[#424242] text-center whitespace-nowrap">
                      {orderPrice.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;
