import axiosInstance from "../axiosInstance.js";
import { useState, useEffect } from "react";

const Orders = () => {
  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    axiosInstance.get("/allOrders") // The interceptor will add the baseURL : "http://localhost:8080/"
      .then((response) => {
        setAllOrders(response.data);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        console.log("Orders request completed");
      });
  }, []);

  return (
    <div className="max-w-6xl h-fit">
      <h3 className="text-xl font-thin text-[#424242] px-2.5 py-5">
        Orders ({allOrders.length})
      </h3>

      <table className="w-full h-max border-t-[0.5px] border-b-[0.5px] border-[#ddd] table-auto border-collapse">
        <thead className="h-[50px] border-b-[0.5px] border-[#ddd]">
          <tr>
            <th className="py-3 text-base font-semibold text-[#bbb] text-center">Type</th>
            <th className="py-3 text-base font-semibold text-[#bbb] text-center">Instrument</th>
            <th className="py-3 text-base font-semibold text-[#bbb] text-center">Qty</th>
            <th className="py-3 text-base font-semibold text-[#bbb] text-center">Price</th>
          </tr>
        </thead>
        <tbody>
          {allOrders.map((order, index) => {
            const orderName = order.name;
            const orderType = order.mode;
            const orderQty = order.qty;
            const orderPrice = order.price;

            return (
              <tr key={index} className="border-b-[0.5px] border-[#eee] hover:bg-gray-50">
                <td className="py-3 text-sm text-[#424242] text-center">{orderType}</td>
                <td className="py-3 text-sm text-[#424242] text-center">{orderName}</td>
                <td className="py-3 text-sm text-[#424242] text-center">{orderQty}</td>
                <td className="py-3 text-sm text-[#424242] text-center">{orderPrice}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;