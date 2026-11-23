import { useState, useEffect, useContext } from "react";
import axiosInstance from "../axiosInstance.js";
import { OrderContext } from "./OrderContext.jsx";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";

const formatINR = (num) => {
  return (Number(num) || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const Funds = () => {
  const [walletBalance, setWalletBalance] = useState(0);
  const [usedMargin, setUsedMargin] = useState(0);
  const [payin, setPayin] = useState(0);
  const [payout, setPayout] = useState(0);

  // Modal state: null | "add" | "withdraw"
  const [modalMode, setModalMode] = useState(null);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { refreshKey } = useContext(OrderContext);

  const fetchFundsData = async () => {
    try {
      const [walletRes, positionsRes] = await Promise.all([
        axiosInstance.get("/wallet"),
        axiosInstance.get("/allPositions"),
      ]);

      if (walletRes.data?.success) {
        setWalletBalance(Number(walletRes.data.balance) || 0);
      }

      const positions = Array.isArray(positionsRes.data)
        ? positionsRes.data
        : [];
      const totalUsed = positions.reduce(
        (sum, pos) =>
          sum + Math.abs(Number(pos.qty) || 0) * (Number(pos.avg) || 0),
        0,
      );
      setUsedMargin(totalUsed);
    } catch (err) {
      console.error("Error fetching funds data:", err);
    }
  };

  useEffect(() => {
    fetchFundsData();
  }, [refreshKey]);

  const openingBalance = walletBalance + usedMargin;

  const openModal = (mode) => {
    setModalMode(mode);
    setAmount("");
    setError("");
  };

  const closeModal = () => {
    setModalMode(null);
    setAmount("");
    setError("");
  };

  const handleTransaction = async (e) => {
    e.preventDefault();
    const numericAmount = Number(amount);

    if (!numericAmount || numericAmount <= 0) {
      setError("Please enter a valid amount greater than ₹0.");
      return;
    }

    if (modalMode === "withdraw" && numericAmount > walletBalance) {
      setError(`Insufficient funds. Available: ₹${formatINR(walletBalance)}`);
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      const endpoint = modalMode === "add" ? "/wallet/add" : "/wallet/withdraw";
      const res = await axiosInstance.post(endpoint, { amount: numericAmount });

      if (res.data?.success) {
        setWalletBalance(Number(res.data.balance));
        if (modalMode === "add") {
          setPayin((prev) => prev + numericAmount);
        } else {
          setPayout((prev) => prev + numericAmount);
        }
        closeModal();
        toast.success(res.data?.message || "Transaction successful.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Transaction failed. Try again.");
      toast.error(
        err.response?.data?.message || "Transaction failed. Try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const equityRows = [
    {
      label: "Available margin",
      value: formatINR(walletBalance),
      highlight: true,
    },
    { label: "Used margin", value: formatINR(usedMargin), highlight: true },
    {
      label: "Available cash",
      value: formatINR(walletBalance),
      highlight: true,
      border: true,
    },
    { label: "Opening balance", value: formatINR(openingBalance) },
    { label: "Payin", value: formatINR(payin) },
    { label: "Payout", value: formatINR(payout) },
    { label: "SPAN", value: "0.00" },
    { label: "Delivery margin", value: "0.00" },
    { label: "Exposure", value: "0.00" },
    { label: "Options Premium", value: "0.00", border: true },
    { label: "Collateral (Liquid funds)", value: "0.00" },
    { label: "Collateral (Equity)", value: "0.00" },
    { label: "Total collateral", value: "0.00" },
  ];

  const commodityRows = [
    { label: "Available margin", value: "0.00", highlight: true },
    { label: "Used margin", value: "0.00", highlight: true },
    { label: "Available cash", value: "0.00", highlight: true, border: true },
    { label: "Opening balance", value: "0.00" },
    { label: "Payin", value: "0.00" },
    { label: "Payout", value: "0.00" },
    { label: "SPAN", value: "0.00" },
    { label: "Delivery margin", value: "0.00" },
    { label: "Exposure", value: "0.00" },
    { label: "Options Premium", value: "0.00", border: true },
  ];

  return (
    <div className="h-auto w-full">
      <div className="mb-4 flex flex-col sm:flex-row justify-end items-start sm:items-center gap-3">
        <p className="mx-0 sm:mx-[15px] text-xs sm:text-[.8rem] text-[#999] font-normal text-start sm:text-end">
          Instant, zero-cost fund transfers with&nbsp;
          <img
            src="/assets/UPI.svg"
            alt="UPI"
            className="h-[18px] w-[28px] sm:h-[20px] sm:w-[32px] py-[2px] inline"
          />
        </p>
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={() => openModal("add")}
            className="flex-1 sm:flex-initial min-h-[36px] sm:min-h-[40px] min-w-[100px] sm:min-w-[120px] text-sm sm:text-base text-white font-medium text-center bg-[#4caf50] rounded-sm hover:opacity-75 cursor-pointer"
          >
            Add funds
          </button>
          <button
            onClick={() => openModal("withdraw")}
            className="flex-1 sm:flex-initial min-h-[36px] sm:min-h-[40px] min-w-[100px] sm:min-w-[120px] text-sm sm:text-base text-white font-medium text-center bg-[#4184f3] rounded-sm hover:opacity-75 cursor-pointer"
          >
            Withdraw
          </button>
        </div>
      </div>

      {/* Headings (side-by-side from 768px upwards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-8 gap-y-2">
        <span>
          <p className="text-sm sm:text-base text-[#444]">
            &nbsp;<i className="fa-sharp fa-solid fa-chart-pie"></i>&nbsp;Equity
          </p>
        </span>
        <span className="hidden md:block">
          <p className="text-sm sm:text-base text-[#444]">
            &nbsp;<i className="fa-solid fa-droplet"></i>&nbsp;Commodity
          </p>
        </span>
      </div>

      {/* Tables (side-by-side from 768px upwards) */}
      <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {/* Equity Table */}
        <div className="border-[0.2px] border-[#ddd] rounded-sm overflow-x-auto">
          <table className="w-full">
            <tbody>
              {equityRows.map((row) => (
                <tr
                  key={row.label}
                  className={`hover:bg-[#f9f9f9] ${row.border ? "border-b-[0.2px] border-[#ddd]" : ""}`}
                >
                  <td>
                    <p className="px-2.5 py-2 sm:px-3 sm:py-2.5 text-[#888] text-xs sm:text-sm lg:text-base font-normal text-start">
                      {row.label}
                    </p>
                  </td>
                  <td>
                    <p
                      className={`px-2.5 py-2 sm:px-3 sm:py-2.5 font-normal text-end whitespace-nowrap ${
                        row.highlight
                          ? "text-[#4184f3] text-lg sm:text-xl md:text-2xl lg:text-3xl"
                          : "text-[#888] text-xs sm:text-sm"
                      }`}
                    >
                      {row.value}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Commodity Heading for Mobile (< 768px) */}
        <span className="block md:hidden mt-2">
          <p className="text-sm sm:text-base text-[#444]">
            &nbsp;<i className="fa-solid fa-droplet"></i>&nbsp;Commodity
          </p>
        </span>

        {/* Commodity Table */}
        <div className="h-fit border-[0.2px] border-[#ddd] rounded-sm overflow-x-auto">
          <table className="w-full">
            <tbody>
              {commodityRows.map((row) => (
                <tr
                  key={row.label}
                  className={`hover:bg-[#f9f9f9] ${row.border ? "border-b-[0.2px] border-[#ddd]" : ""}`}
                >
                  <td>
                    <p className="px-2.5 py-2 sm:px-3 sm:py-2.5 text-[#888] text-xs sm:text-sm lg:text-base font-normal text-start">
                      {row.label}
                    </p>
                  </td>
                  <td>
                    <p
                      className={`px-2.5 py-2 sm:px-3 sm:py-2.5 font-normal text-end whitespace-nowrap ${
                        row.highlight
                          ? "text-[#4184f3] text-lg sm:text-xl md:text-2xl lg:text-3xl"
                          : "text-[#888] text-xs sm:text-sm"
                      }`}
                    >
                      {row.value}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Keep your existing Add / Withdraw Modal (createPortal) unchanged right below */}
      {modalMode &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 px-4">
            <div className="w-full max-w-md rounded-sm bg-white p-5 sm:p-6 shadow-lg">
              <h3
                className={`text-base sm:text-lg font-medium mb-1 ${modalMode === "add" ? "text-[#4caf50]" : "text-[#4184f3]"}`}
              >
                {modalMode === "add" ? "Add Funds" : "Withdraw Funds"}
              </h3>
              <p className="text-xs sm:text-sm text-[#888] mb-4">
                Available cash: ₹{formatINR(walletBalance)}
              </p>

              <form onSubmit={handleTransaction}>
                <label className="block text-xs text-[#666] mb-1">
                  Amount (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  autoComplete="off"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 10000"
                  className="w-full rounded-sm border border-[#ddd] px-3 py-2 text-sm text-[#333] outline-none transition-all focus:border-[#4184f3] focus:ring-2 focus:ring-[#4184f3]/20"
                  autoFocus
                />

                {error && (
                  <p className="mt-2 text-xs sm:text-sm text-[#DF4949]">
                    {error}
                  </p>
                )}

                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 text-xs sm:text-sm font-medium text-[#666] border border-[#ddd] rounded-sm cursor-pointer hover:bg-[#9b9b9b] hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`px-4 py-2 text-xs sm:text-sm text-white font-medium rounded-sm hover:opacity-85 disabled:opacity-50 cursor-pointer ${
                      modalMode === "add" ? "bg-[#4caf50]" : "bg-[#4184f3]"
                    }`}
                  >
                    {submitting
                      ? "Processing..."
                      : modalMode === "add"
                        ? "Add"
                        : "Withdraw"}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default Funds;