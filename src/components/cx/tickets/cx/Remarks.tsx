import { useRef } from "react";

type Props = {
  setView?: (v: any) => void
}

export default function Remarks(_: Props) {

  const tableScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollTable = (offset: number) => {
    tableScrollRef.current?.scrollBy({
      left: offset,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        <div>
          <h2 className="text-2xl font-semibold">
            Remarks
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Manage customer remarks and follow up.
          </p>
        </div>

        <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-medium">
          + Add New Remarks
        </button>

      </div>

      {/* SEARCH & FILTER */}
      <div className="bg-white rounded-[20px] p-5 shadow-sm border border-[#e8e9eb]">

        <div className="flex flex-col xl:flex-row gap-4 justify-between">

          {/* LEFT */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search remarks id, customer, subject, content"
              className="w-full border rounded-xl px-4 py-3 outline-none"
            />
          </div>

          {/* RIGHT */}
          <div className="flex flex-wrap gap-3">

            <select className="border rounded-xl px-4 py-3 bg-white outline-none">
              <option>Select Type</option>
              <option>Complaint</option>
              <option>Feedback</option>
              <option>Delivery</option>
            </select>

            <select className="border rounded-xl px-4 py-3 bg-white outline-none">
              <option>Select Priority</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <select className="border rounded-xl px-4 py-3 bg-white outline-none">
              <option>Select Status</option>
              <option>Pending</option>
              <option>Follow Up</option>
              <option>Closed</option>
            </select>

            <select className="border rounded-xl px-4 py-3 bg-white outline-none">
              <option>Select Date Range</option>
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
            </select>

            <button className="border rounded-xl px-5 py-3 hover:bg-gray-50">
              Reset
            </button>

          </div>

        </div>

      </div>

      {/* STATUS BOXES */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">

        {/* TOTAL REMARKS */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#e8e9eb] overflow-hidden">
          <div className="p-5">
            <div className="text-sm text-gray-500">
              Total Remarks
            </div>

            <div className="text-3xl font-bold mt-2">
              320
            </div>
          </div>

          <div className="bg-gray-50 px-5 py-3 text-sm text-blue-600 font-medium cursor-pointer">
            View All
          </div>
        </div>

        {/* FOLLOW UP */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#e8e9eb] overflow-hidden">
          <div className="p-5">
            <div className="text-sm text-gray-500">
              Follow Up
            </div>

            <div className="text-3xl font-bold mt-2 text-orange-500">
              82
            </div>
          </div>

          <div className="bg-gray-50 px-5 py-3 text-sm text-blue-600 font-medium cursor-pointer">
            View All
          </div>
        </div>

        {/* IMPORTANT */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#e8e9eb] overflow-hidden">
          <div className="p-5">
            <div className="text-sm text-gray-500">
              Important
            </div>

            <div className="text-3xl font-bold mt-2 text-red-500">
              34
            </div>
          </div>

          <div className="bg-gray-50 px-5 py-3 text-sm text-blue-600 font-medium cursor-pointer">
            View All
          </div>
        </div>

        {/* RESPONDED */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#e8e9eb] overflow-hidden">
          <div className="p-5">
            <div className="text-sm text-gray-500">
              Responded
            </div>

            <div className="text-3xl font-bold mt-2 text-green-500">
              190
            </div>
          </div>

          <div className="bg-gray-50 px-5 py-3 text-sm text-blue-600 font-medium cursor-pointer">
            View All
          </div>
        </div>

        {/* CLOSED */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#e8e9eb] overflow-hidden">
          <div className="p-5">
            <div className="text-sm text-gray-500">
              Closed
            </div>

            <div className="text-3xl font-bold mt-2 text-gray-700">
              120
            </div>
          </div>

          <div className="bg-gray-50 px-5 py-3 text-sm text-blue-600 font-medium cursor-pointer">
            View All
          </div>
        </div>

      </div>

      {/* TABLE */}
      <div className="w-full overflow-hidden bg-white rounded-[20px] shadow-sm border border-[#e8e9eb]">

        <div
          ref={tableScrollRef}
          className="overflow-x-auto"
        >

          <table className="w-full min-w-[1700px]">

            <thead className="bg-gray-50 border-b">

              <tr>

                <th className="px-4 py-4 text-left">
                  <input type="checkbox" />
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Remark ID
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Customer
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Subject
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Type
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Priority
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Status
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Assigned To
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Created At
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {[1,2,3,4,5].map((i) => (

                <tr
                  key={i}
                  className="border-b hover:bg-gray-50 text-sm"
                >

                  <td className="px-4 py-4">
                    <input type="checkbox" />
                  </td>

                  <td className="px-4 py-4">
                    RMK-000{i}
                  </td>

                  <td className="px-4 py-4">
                    <div className="font-medium">
                      Customer Name
                    </div>

                    <div className="text-xs text-gray-400">
                      customer@email.com
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    Parcel Delay
                  </td>

                  <td className="px-4 py-4">
                    Complaint
                  </td>

                  <td className="px-4 py-4">
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs">
                      High
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs">
                      Follow Up
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    Support Team
                  </td>

                  <td className="px-4 py-4">
                    18 May 2026
                  </td>

                  <td className="px-4 py-4 text-xl cursor-pointer">
                    ⋮
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div className="flex items-center justify-between p-5 border-t border-gray-100">

          <div className="text-sm text-gray-500">
            Showing 1 - 5 of 320 remarks
          </div>

          <div className="flex items-center gap-2">

            <button
              onClick={() => scrollTable(-300)}
              className="w-9 h-9 border rounded-lg hover:bg-gray-50"
            >
              &lt;
            </button>

            <button className="w-9 h-9 border rounded-lg bg-orange-50">
              1
            </button>

            <button className="w-9 h-9 border rounded-lg">
              2
            </button>

            <button className="w-9 h-9 border rounded-lg">
              3
            </button>

            <button
              onClick={() => scrollTable(300)}
              className="w-9 h-9 border rounded-lg hover:bg-gray-50"
            >
              &gt;
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}
