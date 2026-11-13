import { Route, Routes } from "react-router-dom";
import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { OrderProvider } from "./OrderContext";
import OrderWindow from "./OrderWindow";
import { Toaster } from "react-hot-toast";
import TradingChart from "./TradingChart.jsx";

const Dashboard = () => {
  return (
    <OrderProvider>
      <div className="dashboard-container">
        {/* WatchList can now access the context to trigger the pop-up by wrapping the whole dashboard-container in OrderProvider*/}
        <WatchList />

        <div className="content w-full bg-white">
          <Routes>
            <Route exact path="/" element={<Summary />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/holdings" element={<Holdings />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/funds" element={<Funds />} />
            <Route path="/apps" element={<Apps />} />
            <Route path="/chart/:symbol" element={<TradingChart />} />
          </Routes>
        </div>
      </div>
      {/*Render the order window pop-up at the dashboard. It will remain invisible until isOpen becomes true in the context. */}
      <OrderWindow />
      {/*Toaster window Which notifies whenever an order is placed.*/}
      <Toaster position="bottom-center" reverseOrder={false} />
    </OrderProvider>
  );
};

export default Dashboard;
