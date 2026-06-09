import { useRef } from "react";
import { Download, Printer } from "lucide-react";

type Props = {
  setView?: (v: any) => void;
};

export default function Hold(_: Props) {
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
            Hold
          </h2>

          <p className="text-sm text-gray-500">
            Keep an eye on your dispatch orders across the whole hub network.
          </p>
        </div>

      </div>

      {/* SEARCH + ACTION */}
      <div className="bg-white rounded-[20px] p-5 shadow-sm border border-[#e8e9eb]">

        <div className="flex flex-col lg:flex-row lg:items-center gap-4">

          <input
            type="text"
            placeholder="Search tracking id"
            className="border rounded-xl px-4 py-3 outline-none flex-1"
          />

          <div className="flex items-center gap-3 flex-wrap">

            <button className="border px-5 py-3 rounded-xl hover:bg-orange-50">
              Change To Previous State
            </button>

            <button className="border px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-orange-50">
              <Download size={16} />
              Download
            </button>

            <button className="border px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-orange-50">
              <Printer size={16} />
              Print
            </button>

          </div>

        </div>

      </div>

      {/* TABLE */}
      <div className="w-full overflow-hidden bg-white rounded-[20px] shadow-sm border border-[#e8e9eb]">

        <div
          ref={tableScrollRef}
          className="overflow-x-auto"
        >

          <table className="w-full min-w-[1900px]">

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
                  Order Type
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Sender
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Receiver
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Location
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Weight
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  COD
                </th>

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Age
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

                <th className="px-4 py-4 text-left text-xs text-gray-500 uppercase">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {[1, 2, 3, 4, 5].map((i) => (

                <tr
                  key={i}
                  className="border-b text-sm hover:bg-gray-50 h-[72px]"
                >

                  <td className="px-4 py-4">
                    <input type="checkbox" />
                  </td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                  <td className="px-4 py-4"></td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mt-5 p-5 border-t border-gray-100">

          <div className="text-sm text-gray-500">
            Showing 1 - 5 of 120 hold orders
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