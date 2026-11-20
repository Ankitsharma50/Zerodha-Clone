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

      const positions = Array.isArray(positionsRes.data) ? positionsRes.data : [];
      const totalUsed = positions.reduce(
        (sum, pos) => sum + Math.abs(Number(pos.qty) || 0) * (Number(pos.avg) || 0),
        0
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
      toast.error(err.response?.data?.message || "Transaction failed. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="h-auto min-w-[300px]">
      <div className="mb-4 flex justify-end items-center">
        <p className="mx-[15px] text-[.8rem] text-[#999] font-normal text-end">
          Instant, zero-cost fund transfers with&nbsp;
          <img
            src="/assets/UPI.svg"
            alt="UPI"
            className="h-[20px] w-[32px] py-[2px] inline"
          />
        </p>
        <button
          onClick={() => openModal("add")}
          className="min-h-[40px] min-w-[120px] m-[2px] text-base text-white font-medium text-center bg-[#4caf50] rounded-sm hover:opacity-75 cursor-pointer"
        >
          Add funds
        </button>
        <button
          onClick={() => openModal("withdraw")}
          className="min-h-[40px] min-w-[120px] m-[2px] text-base text-white font-medium text-center bg-[#4184f3] rounded-sm hover:opacity-75 cursor-pointer"
        >
          Withdraw
        </button>
      </div>

      <div className="grid grid-cols-2 gap-x-8">
        <span>
          <p className="text-[#444]">
            &nbsp;<i className="fa-sharp fa-solid fa-chart-pie"></i>&nbsp;Equity
          </p>
        </span>
        <span>
          <p className="text-[#444]">
            &nbsp;<i className="fa-solid fa-droplet"></i>&nbsp;Commodity
          </p>
        </span>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-x-8">
        {/* Equity Table */}
        <div className="border-[0.2px] border-[#ddd] rounded-sm">
          <table className="w-full">
            <tbody>
              <tr className="mb-[10px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Available margin</p></td>
                <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">{formatINR(walletBalance)}</p></td>
              </tr>
              <tr className="mb-[10px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Used margin</p></td>
                <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">{formatINR(usedMargin)}</p></td>
              </tr>
              <tr className="mb-[10px] border-b-[0.2px] border-[#ddd] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Available cash</p></td>
                <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">{formatINR(walletBalance)}</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Opening balance</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">{formatINR(openingBalance)}</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Payin</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">{formatINR(payin)}</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Payout</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">{formatINR(payout)}</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">SPAN</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Delivery margin</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Exposure</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9] border-b-[0.2px] border-[#ddd]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Options Premium</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Collateral (Liquid funds)</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Collateral (Equity)</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Total collateral</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Commodity Table */}
        <div className="h-fit border-[0.2px] border-[#ddd] rounded-sm">
          <table className="w-full">
            <tbody>
              <tr className="mb-[10px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Available margin</p></td>
                <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[10px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Used margin</p></td>
                <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[10px] border-b-[0.2px] border-[#ddd] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Available cash</p></td>
                <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Opening balance</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Payin</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Payout</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">SPAN</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Delivery margin</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Exposure</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
              <tr className="mb-[8px] hover:bg-[#f9f9f9] border-b-[0.2px] border-[#ddd]">
                <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Options Premium</p></td>
                <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Withdraw Modal */}
      {modalMode && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-sm bg-white p-6 shadow-lg">
            <h3 className={`text-lg font-medium mb-1 ${modalMode === "add" ? "text-[#4caf50]": "text-[#4184f3]"}`}>
              {modalMode === "add" ? "Add Funds" : "Withdraw Funds"}
            </h3>
            <p className="text-sm text-[#888] mb-4">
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
                <p className="mt-2 text-sm text-[#DF4949]">{error}</p>
              )}

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 text-sm font-medium text-[#666] border border-[#ddd] rounded-sm cursor-pointer hover:bg-[#9b9b9b] hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className={`px-4 py-2 text-sm text-white font-medium rounded-sm hover:opacity-85 disabled:opacity-50 cursor-pointer ${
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
        document.body
      )}
    </div>
  );
};

export default Funds;