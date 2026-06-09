import { useRef } from "react";

type Props = {
  setView?: (v: any) => void;
};

export default function FinanceManagement(_: Props) {
  const tableScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollTable = (offset: number) => {
    tableScrollRef.current?.scrollBy({
      left: offset,
      behavior: "smooth",
    });
  };

  const scrollToPosition = (
    position: "start" | "mid" | "end"
  ) => {
    if (!tableScrollRef.current) return;

    const el = tableScrollRef.current;

    let targetLeft = 0;

    if (position === "mid") {
      targetLeft =
        (el.scrollWidth - el.clientWidth) / 2;
    } else if (position === "end") {
      targetLeft =
        el.scrollWidth - el.clientWidth;
    }

    el.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h2 className="text-2xl font-semibold">
            Finance Management
          </h2>

          <p className="text-sm text-gray-500">
            Manage financial accounts and monitor performance indicators.
          </p>
        </div>

        <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-medium">
          Create New Financial Reports +
        </button>

      </div>

      {/* SEARCH SECTION */}
      <div className="bg-white rounded-[20px] p-5 shadow-sm border border-[#e8e9eb] mb-6">

        <div className="grid grid-cols-1 gap-4">

          <input
            type="text"
            placeholder="Search name, phone, email"
            className="border rounded-xl px-4 py-3 outline-none"
          />

        </div>

      </div>

      {/* TABLE */}
      <div className="w-full overflow-hidden bg-white rounded-[20px] shadow-sm border border-[#e8e9eb]">

        <div
          ref={tableScrollRef}
          className="overflow-x-auto"
        >

          <table className="w-full min-w-[1200px]">

            <thead className="bg-gray-50 border-b">

              <tr>

                <th className="px-4 py-4 text-left">
                  <input type="checkbox" />
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  SN
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Statement ID
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Name
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Amount
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Settlement Date
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Remark
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {[1, 2, 3, 4, 5].map((i) => (

                <tr
                  key={i}
                  className="border-b text-sm hover:bg-gray-50"
                >

                  <td className="px-4 py-4">
                    <input type="checkbox" />
                  </td>

                  <td className="px-4 py-4">
                    {i}
                  </td>

                  <td className="px-4 py-4 font-medium text-orange-600">
                    STM-2026{i}
                  </td>

                  <td className="px-4 py-4">
                    <div className="font-medium">
                      Finance User
                    </div>

                    <div className="text-xs text-gray-400">
                      finance@email.com
                    </div>
                  </td>

                  <td className="px-4 py-4 font-medium">
                    Rs. 25,000
                  </td>

                  <td className="px-4 py-4">
                    17 May 2026
                  </td>

                  <td className="px-4 py-4">
                    Monthly Settlement
                  </td>

                  <td className="px-4 py-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                      Completed
                    </span>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mt-5 p-5 border-t border-gray-100">

          <div className="text-sm text-gray-500">
            Showing 1 - 5 of 240 statements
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
              onClick={() => scrollToPosition("start")}
              className="w-9 h-9 border rounded-lg hover:bg-gray-50 flex items-center justify-center text-sm font-medium"
            >
              1
            </button>

            <button
              type="button"
              onClick={() => scrollToPosition("mid")}
              className="w-9 h-9 border rounded-lg hover:bg-gray-50 flex items-center justify-center text-sm font-medium"
            >
              2
            </button>

            <button
              type="button"
              onClick={() => scrollToPosition("end")}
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