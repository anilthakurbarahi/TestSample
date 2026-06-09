import { useRef } from "react";
import { Download, Printer } from "lucide-react";

const sampleRows = new Array(5).fill(0).map((_, i) => ({
  id: `TRK-8821932`,
  origin: [
    "KTHMANDU",
    "Lalitpur",
    "Pokhara Hub",
    "Chitwan branch",
    "Pokhara Hub",
  ][i],
  sender: "Abishek Thapa",
  receiver: "Abishek Thapa",
  address: ["Pokhara", "Butwal", "lekhmath", "bardibas", "koteshor"][i],
  route: [
    "Lalitpur - Innter",
    "Internal - Kathmandu",
    "Imadol-Kalanki",
    "KTM-Maharajgunj",
    "Imadol-Koteshwor",
  ][i],
  finance: [
    "COD: 1500.0",
    "COD: 1200.0",
    "COD: 0.0",
    "COD: 0.0",
    "COD: 1500.0",
  ][i],
  weight: "1 Kg",
  status: ["In Transit", "Delivered", "Pending", "Cancelled", "Delivered"][i],
  rider: ["Rider A", "Rider B", "Rider C", "Rider D", "Rider E"][i],
  remarks: [
    "On time",
    "Delivered",
    "Awaiting pickup",
    "Delayed",
    "Returned",
  ][i],
  lastUpdated: [
    "10:32 AM",
    "09:15 AM",
    "11:45 AM",
    "08:20 AM",
    "12:05 PM",
  ][i],
  action: ["View", "Track", "Edit", "View", "Refund"][i],
}));

type Props = {
  setView?: (v: any) => void;
};

export default function Orders(_: Props) {
  const tableScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollTable = (offset: number) => {
    tableScrollRef.current?.scrollBy({
      left: offset,
      behavior: "smooth",
    });
  };

  const scrollToPosition = (position: 'start' | 'mid' | 'end') => {
    if (!tableScrollRef.current) return;
    const el = tableScrollRef.current;
    let targetLeft = 0;
    if (position === 'mid') {
      targetLeft = (el.scrollWidth - el.clientWidth) / 2;
    } else if (position === 'end') {
      targetLeft = el.scrollWidth - el.clientWidth;
    }
    el.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <header className="w-[1137px] h-[64px] flex justify-between">
              <div>
                <h2 className="text-3xl font-bold">Orders</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Manage and track package orders across the network.
                </p>
              </div>
            </header>
            <section className="w-[1116px] h-[40px] border border-[#D1D5DB] rounded-xl bg-white px-2">
              <div className="flex h-full items-center gap-6 text-sm font-medium overflow-x-auto">
                {[
                  "All",
                  "Pickup Order",
                  "Ready To Pick",
                  "In Progress",
                  "Delivered",
                  "Failed",
                  "RTV",
                  "Cancelled",
                ].map((tab) => (
                  <button
                    key={tab}
                    className="whitespace-nowrap px-4 py-2 rounded-lg hover:bg-gray-100"
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </section>

            {/* FILTERS */}
            <section className="w-[1116px] h-[176px] bg-white border border-[#D1D5DB] rounded-2xl p-4">
                <div className="grid grid-cols-5 gap-x-4 gap-y-4">
                  {[
                    "Origin Hub",
                    "Rider Name",
                    "Route",
                    "Destination Hub",
                    "Current Status",
                    "Order Type",
                    "Date Range",
                    "Vendor",
                    "Operation Dept",
                    "Payment Type",
                  ].map((item) => (
                    <div key={item}>
                      <label className="text-sm text-gray-500 mb-2 block">
                        {item}
                      </label>
                      <select className="w-full h-[44px] border rounded-lg px-3">
                        <option>Select</option>
                      </select>
                    </div>
                  ))}
                </div>


              <div className="grid grid-cols-1 xl:grid-cols-[repeat(4,minmax(0,1fr))_auto] gap-4 mb-5">
                {[
                  "Order Type",
                  "Date Range",
                  "Vendor",
                  "Operation Dept",
                ].map((item) => (
                  <label key={item}>
                    <div className="text-sm text-gray-500 mb-2">{item}</div>

                    <select className="w-full border rounded-xl px-4 py-3 bg-gray-50 outline-none">
                      <option>Select</option>
                    </select>
                  </label>
                ))}

                <button className="border rounded-xl px-4 py-3 h-fit self-end">
                  Clear Filters
                </button>
              </div>

              {/* ACTIONS */}
              <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                <div className="flex flex-wrap gap-3">
                  <button className="bg-orange-700 text-white px-5 py-3 rounded-xl">
                    New Order +
                  </button>

                  <button className="border px-5 py-3 rounded-xl">
                    Bulk Order
                  </button>
                </div>

                <div className="ml-auto flex gap-3">
                  <button className="border px-4 py-3 rounded-xl flex items-center gap-2">
                    <Download size={16} />
                    Download
                  </button>

                  <button className="border px-4 py-3 rounded-xl flex items-center gap-2">
                    <Printer size={16} />
                    Print
                  </button>
                </div>
              </div>

              {/* SEARCH */}
              <div className="mt-5">
                <input
                  className="w-full border rounded-xl px-4 py-3 outline-none"
                  placeholder="Search tracking id"
                />
              </div>
            </section>

            {/* TABLE */}
            <section className="w-full overflow-hidden">
              <div className="bg-white rounded-[24px] shadow-sm border-t border-b border-[#e8e9eb] overflow-hidden">
                <div
                  ref={tableScrollRef}
                  className="overflow-x-auto"
                >
                  <table className="min-w-[1500px] w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        {[
                          "TRACKING ID",
                          "ORIGIN",
                          "SENDER",
                          "RECEIVER",
                          "ADDRESS",
                          "ROUTE",
                          "FINANCE",
                          "WEIGHT",
                          "STATUS",
                          "RIDER",
                          "REMARKS",
                          "LAST UPDATED",
                          "ACTION",
                        ].map((head) => (
                          <th
                            key={head}
                            className="px-4 py-4 text-xs uppercase tracking-wider text-gray-500 text-left whitespace-nowrap"
                          >
                            {head}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sampleRows.map((r, idx) => (
                        <tr
                          key={idx}
                          className="border-b border-gray-100 text-sm hover:bg-gray-50 transition"
                        >
                          <td className="px-4 py-4 text-orange-600 font-medium whitespace-nowrap">
                            {r.id}
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            {r.origin}
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            {r.sender}

                            <div className="text-xs text-gray-400 mt-1">
                              +977 9841*****
                            </div>
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            {r.receiver}

                            <div className="text-xs text-gray-400 mt-1">
                              +977 9841*****
                            </div>
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            {r.address}
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            {r.route}
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            {r.finance}

                            <div className="text-xs text-gray-400 mt-1">
                              D. Charge: 129
                            </div>
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            {r.weight}
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-medium">
                              {r.status}
                            </span>
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            {r.rider}
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            {r.remarks}
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap">
                            {r.lastUpdated}
                          </td>

                          <td className="px-4 py-4 whitespace-nowrap text-blue-600 font-medium cursor-pointer">
                            {r.action}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* PAGINATION */}
              <div className="flex items-center justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => scrollTable(-300)}
                  className="w-9 h-9 border rounded-lg hover:bg-gray-50 flex items-center justify-center text-sm font-medium"
                >
                  &lt;
                </button>
                <button
                  type="button"
                  onClick={() => scrollToPosition('start')}
                  className="w-9 h-9 border rounded-lg hover:bg-gray-50 flex items-center justify-center text-sm font-medium"
                >
                  1
                </button>
                <button
                  type="button"
                  onClick={() => scrollToPosition('mid')}
                  className="w-9 h-9 border rounded-lg hover:bg-gray-50 flex items-center justify-center text-sm font-medium"
                >
                  2
                </button>
                <button
                  type="button"
                  onClick={() => scrollToPosition('end')}
                  className="w-9 h-9 border rounded-lg hover:bg-gray-50 flex items-center justify-center text-sm font-medium"
                >
                  3
                </button>
                <button
                  type="button"
                  onClick={() => scrollTable(300)}
                  className="w-9 h-9 border rounded-lg hover:bg-gray-50 flex items-center justify-center text-sm font-medium"
                >
                  &gt;
                </button>
              </div>
            </section>
          </div>
  );
}