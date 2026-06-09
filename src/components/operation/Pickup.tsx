import { useRef } from "react";

type Props = {
  setView?: (v: any) => void;
};

export default function Pickup(_: Props) {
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
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Pickup Operations
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Manage and track pickup orders across the hub network.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button className="px-4 py-2 border rounded-xl bg-white hover:bg-gray-50">
              Bulk Action
            </button>

            <button className="px-4 py-2 border rounded-xl bg-white hover:bg-gray-50">
              Download
            </button>

            <button className="px-4 py-2 border rounded-xl bg-white hover:bg-gray-50">
              Print
            </button>
          </div>
        </div>

        {/* MAIN CARD */}
        <div className="bg-white p-5 rounded-[24px] shadow-sm border border-[#e8e9eb]">

          {/* TABS */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-5">
            {[
              "Pickup order",
              "Rider Assigned",
              "Pickup Completed",
              "Arrived",
              "Failed",
              "Cancelled",
            ].map((t, i) => (
              <button
                key={t}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm transition ${
                  i === 0
                    ? "bg-orange-100 text-orange-700"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* SEARCH + ACTION */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
            <div className="w-full lg:w-[320px]">
              <input
                className="w-full border rounded-xl px-4 py-3 outline-none"
                placeholder="Search tracking id"
              />
            </div>

            <div>
              <button className="px-4 py-3 border rounded-xl bg-white hover:bg-gray-50">
                Action
              </button>
            </div>
          </div>

          {/* TABLE */}
          <div className="w-full overflow-hidden rounded-2xl border border-[#e8e9eb]">
            <div ref={tableScrollRef} className="overflow-x-auto">
              <table className="min-w-[1000px] w-full">
                <thead className="bg-gray-50">
                  <tr>
                    {[
                      "SN",
                      "ORDER TYPE",
                      "SERVICE TYPE",
                      "SENDER",
                      "ADDRESS",
                      "PIECES",
                      "PICKUP RIDER",
                      "ACTION",
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-4 text-xs uppercase tracking-wider text-left text-gray-500 whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-100 text-sm hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-4 whitespace-nowrap">
                        {i}
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="inline-block w-6 h-6 bg-green-500 rounded-full" />
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        DTD
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        SENDER NAME

                        <div className="text-xs text-gray-400 mt-1">
                          9700000000
                        </div>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        Lalitpur
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        6
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        RIDER NAME
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <button className="bg-orange-700 text-white px-4 py-2 rounded-xl text-sm hover:bg-orange-800 transition">
                          view details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* PAGINATION */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mt-5">

            <div className="text-sm text-gray-500">
              showing 1 of 10 of 97 results
            </div>

            <div className="flex items-center gap-2">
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
          </div>
        </div>
      </div>
  );
}