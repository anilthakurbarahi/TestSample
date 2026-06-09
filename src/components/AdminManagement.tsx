import { useRef } from "react";

type Props = {
  setView?: (v: any) => void;
};

export default function AdminManagement(_: Props) {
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
              Admin Management
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Oversea admin accounts and track performance metrics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button className="px-4 py-2 border rounded-xl bg-white hover:bg-gray-50">
              Add Admin
            </button>

            <button className="px-4 py-2 border rounded-xl bg-white hover:bg-gray-50">
              Download
            </button>
          </div>
        </div>

        {/* MAIN CARD */}
        <div className="bg-white p-5 rounded-[24px] shadow-sm border border-[#e8e9eb]">

          {/* STATUS BOXES */}
          <div className="flex gap-4 mb-6">
            <div className="bg-orange-50 border border-orange-100 rounded-2xl px-6 py-4 min-w-[180px]">
              <div className="text-sm text-gray-500">
                All
              </div>

              <div className="text-3xl font-bold text-orange-700 mt-2">
                24
              </div>
            </div>

            <div className="bg-green-50 border border-green-100 rounded-2xl px-6 py-4 min-w-[180px]">
              <div className="text-sm text-gray-500">
                Active
              </div>

              <div className="text-3xl font-bold text-green-700 mt-2">
                18
              </div>
            </div>
          </div>

          {/* SEARCH */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">

            <div className="relative w-full lg:w-[420px]">
              <input
                type="text"
                placeholder="Search name, phone, email"
                className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none"
              />

              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                width="18"
                height="18"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <div>
              <button className="bg-orange-700 text-white px-5 py-3 rounded-xl hover:bg-orange-800 transition">
                Search
              </button>
            </div>
          </div>

          <div className="w-full overflow-hidden rounded-2xl border border-[#e8e9eb]">
            <div ref={tableScrollRef} className="overflow-x-auto">
              <table className="min-w-[1200px] w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-4 text-left">
                      <input type="checkbox" />
                    </th>
                    {[
                      "SN",
                      "NAME",
                      "PHONE",
                      "LOCATION",
                      "POSITION",
                      "JOINED",
                      "STATUS",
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

                  {[1, 1, 1].map((_, i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-100 text-sm hover:bg-gray-50 transition"
                    >

                      <td className="px-4 py-4 whitespace-nowrap">
                        <input type="checkbox" />
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        1
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        Sushant Thapa

                        <div className="text-xs text-gray-400 mt-1">
                          admin@gmail.com
                        </div>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        +977 9812345678
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        Kathmandu
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        Super Admin
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        17 May 2026
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                          Active
                        </span>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">

                          <button className="px-4 py-2 rounded-xl border border-orange-200 bg-orange-50 text-orange-700 text-sm hover:bg-orange-100 transition">
                            Edit
                          </button>

                          <button className="px-4 py-2 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 text-sm hover:bg-blue-100 transition">
                            Update Password
                          </button>

                        </div>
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
              Showing 1 - 3 of 24 admins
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