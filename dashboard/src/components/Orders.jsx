import axiosInstance from "../axiosInstance.js";
import { useState, useEffect, useContext } from "react";
import { OrderContext } from "./OrderContext.jsx";

const Orders = () => {
  const [allOrders, setAllOrders] = useState([]);
  const { refreshKey } = useContext(OrderContext);
  useEffect(() => {
    axiosInstance
      .get("/allOrders") // The interceptor will add the baseURL : "http://localhost:8080/"
      .then((response) => {
        setAllOrders(response.data);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        console.log("Orders request completed");
      });
  }, [refreshKey]);

  return (
    <div className="max-w-6xl h-fit">
      <h3 className="text-xl font-thin text-[#424242] px-2.5 py-5">
        Orders ({allOrders.length})
      </h3>

      {allOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-[#a8a8a8]">
          <p className="text-lg">You haven't placed any orders today</p>
        </div>
      ) : (
        <table className="w-full h-max border-t-[0.5px] border-b-[0.5px] border-[#ddd] table-auto border-collapse">
          <thead className="h-[50px] border-b-[0.5px] border-[#ddd]">
            <tr>
              <th className="py-3 px-3 text-base font-semibold text-[#bbb] text-left">
                Time
              </th>
              <th className="py-3 text-base font-semibold text-[#bbb] text-center">
                Type
              </th>
              <th className="py-3 text-base font-semibold text-[#bbb] text-center">
                Instrument
              </th>
              <th className="py-3 text-base font-semibold text-[#bbb] text-center">
                Product
              </th>
              <th className="py-3 text-base font-semibold text-[#bbb] text-center">
                Qty
              </th>
              <th className="py-3 text-base font-semibold text-[#bbb] text-center">
                Price
              </th>
            </tr>
          </thead>
          <tbody>
            {allOrders.map((order, index) => {
              const orderName = order.name;
              const orderType = order.mode;
              const orderQty = order.qty;
              const orderPrice = order.price;
              const orderProduct = order.product;
              const orderTime = order.createdAt
                ? new Date(order.createdAt).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: false,
                  })
                : "--";
              return (
                <tr
                  key={index}
                  className="border-b-[0.5px] border-[#eee] hover:bg-gray-50"
                >
                  <td className="py-3 px-4 text-sm text-[#9b9b9b] text-left">
                    {orderTime}
                  </td>
                  <td
                    className={`py-3 text-sm text-center font-medium ${orderType === "BUY" ? "text-[#5F98DA]" : "text-[#FF794E]"}`}
                  >
                    {orderType}
                  </td>

                  <td className="py-3 text-sm text-[#424242] text-center">
                    {orderName}
                  </td>

                  <td className="py-3 text-sm text-[#424242] text-center">
                    <span
                      className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                        orderProduct === "MIS"
                          ? "bg-blue-50 text-[#4184f3] border border-blue-200"
                          : "bg-gray-100 text-gray-600 border border-gray-200"
                      }`}
                    >
                      {orderProduct || "CNC"}
                    </span>
                  </td>

                  <td className="py-3 text-sm text-[#424242] text-center">
                    {orderQty}
                  </td>
                  <td className="py-3 text-sm text-[#424242] text-center">
                    {orderPrice.toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Orders;