import { Link } from "react-router-dom";

const Funds = () => {
  return (
    <div className="h-auto min-w-[300px]">
      <div className="mb-4 flex justify-end items-center">
        <p className="mx-[15px] text-[.8rem] text-[#999] font-normal text-end">
          Instant, zero-cost fund transfers with&nbsp;
          <img
            src="/assets/UPI.svg"
            alt="UPI"
            className="h-[20px] w-[32px] py-[2px] inline"
          ></img>
        </p>
        <Link className="min-h-[40px] min-w-[120px] m-[2px] text-base text-white font-medium text-center bg-[#4caf50] content-center place-self-center rounded-sm hover:opacity-75">
          <p>Add funds</p>
        </Link>
        <Link className="min-h-[40px] min-w-[120px] m-[2px] text-base text-white font-medium text-center bg-[#4184f3] content-center place-self-center rounded-sm hover:opacity-75">
          <p>Withdraw</p>
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-8">
          <span>
            <p className="text-[#444]">
              &nbsp;<i className="fa-sharp fa-solid fa-chart-pie"></i>&nbsp;Equity
            </p>
          </span>
          <span>
            <p className="text-[#444]">
              &nbsp;<i class="fa-solid fa-droplet"></i>&nbsp;Commodity
            </p>
          </span>
        </div>
      <div className=" mt-2 grid grid-cols-2 gap-x-8">
        <div className="border-[0.2px] border-[#ddd] rounded-sm">
          <table className="w-full">
            <tr className="mb-[10px] hover:bg-[#f9f9f9]">
              <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Available margin</p></td>
              <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">1,00,000.00</p></td>
            </tr>
            <tr className="mb-[10px] hover:bg-[#f9f9f9]">
              <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Used margin</p></td>
              <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">0.00</p></td>
            </tr>
            <tr className="mb-[10px] border-b-[0.2px] border-[#ddd] hover:bg-[#f9f9f9]">
              <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Available cash</p></td>
              <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">1,00,000.00</p></td>
            </tr>
            <tr className="mb-[8px] hover:bg-[#f9f9f9]">
              <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Opening balance</p></td>
              <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">1,00,000.00</p></td>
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
            <tr className="mb-[8px] hover:bg-[#f9f9f9] ">
              <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Collateral (Liquid funds)</p></td>
              <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
            </tr>
            <tr className="mb-[8px] hover:bg-[#f9f9f9] ">
              <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Collateral (Equity)</p></td>
              <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
            </tr>
            <tr className="mb-[8px] hover:bg-[#f9f9f9] ">
              <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Total collateral</p></td>
              <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">0.00</p></td>
            </tr>
          </table>
        </div>
        <div className="h-fit border-[0.2px] border-[#ddd] rounded-sm">
          <table className="w-full">
            <tr className="mb-[10px] hover:bg-[#f9f9f9]">
              <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Available margin</p></td>
              <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">50,000.00</p></td>
            </tr>
            <tr className="mb-[10px] hover:bg-[#f9f9f9]">
              <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Used margin</p></td>
              <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">0.00</p></td>
            </tr>
            <tr className="mb-[10px] border-b-[0.2px] border-[#ddd] hover:bg-[#f9f9f9]">
              <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Available cash</p></td>
              <td><p className="px-[12px] py-[10px] text-[#4184f3] text-3xl font-normal text-end">50,000.00</p></td>
            </tr>
            <tr className="mb-[8px] hover:bg-[#f9f9f9]">
              <td><p className="px-[12px] py-[10px] text-[#888] text-base font-normal text-start">Opening balance</p></td>
              <td><p className="px-[12px] py-[10px] text-[#888] text-sm font-normal text-end">1,00,000.00</p></td>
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
          </table>
        </div>
      </div>
    </div>
  );
};

export default Funds;
