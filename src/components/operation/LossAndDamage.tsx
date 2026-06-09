import { useRef } from "react";

type Props = {
  setView?: (v: any) => void
}

export default function LossAndDamage(_: Props) {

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
      <div className="flex items-center justify-between mb-6">

        <div>
          <h2 className="text-2xl font-semibold">
            Loss and Damage
          </h2>

          <p className="text-sm text-gray-500">
            Stay vigilant regarding your dispatch orders throughout the entire hub network to prevent loss and damage.
          </p>
        </div>

      </div>

      {/* ACTION BUTTONS */}
      <div className="flex flex-wrap justify-end gap-3">

        <button className="border rounded-xl px-5 py-3 hover:bg-gray-50">
          🔄 Change to Previous State
        </button>

        <button className="border rounded-xl px-5 py-3 hover:bg-gray-50">
          ⬇️ Download
        </button>

        <button className="border rounded-xl px-5 py-3 hover:bg-gray-50">
          🖨️ Print
        </button>

      </div>

      {/* SEARCH */}
      <div className="bg-white rounded-[20px] p-5 shadow-sm border border-[#e8e9eb]">

        <input
          type="text"
          placeholder="Search tracking id"
          className="w-full border rounded-xl px-4 py-3 outline-none"
        />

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
                  SN
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Date
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Tracking ID
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Sender
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Receiver
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Weight
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  COD
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Package
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Previous States
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Last Updated By
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Last Updated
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
                    {i}
                  </td>

                  <td className="px-4 py-4">
                    18 May 2026
                  </td>

                  <td className="px-4 py-4">
                    TRK-00{i}234
                  </td>

                  <td className="px-4 py-4">
                    Sender Name
                  </td>

                  <td className="px-4 py-4">
                    Receiver Name
                  </td>

                  <td className="px-4 py-4">
                    2 KG
                  </td>

                  <td className="px-4 py-4">
                    Rs. 2500
                  </td>

                  <td className="px-4 py-4">
                    Damaged Box
                  </td>

                  <td className="px-4 py-4">
                    In Transit
                  </td>

                  <td className="px-4 py-4">
                    Admin Team
                  </td>

                  <td className="px-4 py-4">
                    19 May 2026
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div className="flex items-center justify-between p-5 border-t border-gray-100">

          <div className="text-sm text-gray-500">
            Showing 1 - 5 of 80 records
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