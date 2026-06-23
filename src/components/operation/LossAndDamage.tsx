import { useState } from 'react'
import { Download, Printer } from 'lucide-react'
import Pagination from '../shared/Pagination'
import searchIcon from '../../assets/MagnifyingGlass.svg'

type Props = {
  setView?: (v: any) => void
}

const sampleRows = [
  {
    sn: 1,
    date: '18 May 2026',
    trackingId: 'TRK-001234',
    sender: 'Abishek Thapa',
    senderPhone: '+977 9841000001',
    receiver: 'Suresh KC',
    receiverPhone: '+977 9851000001',
    weight: '2 KG',
    cod: 'Rs. 2,500',
    packageNote: 'Damaged Box',
    prevState: 'In Transit',
    updatedBy: 'Admin Team',
    lastUpdated: '19 May 2026',
  },
  {
    sn: 2,
    date: '17 May 2026',
    trackingId: 'TRK-001235',
    sender: 'Sita Dev',
    senderPhone: '+977 9801000002',
    receiver: 'Ram Bahadur',
    receiverPhone: '+977 9813000002',
    weight: '1.5 KG',
    cod: 'Rs. 1,200',
    packageNote: 'Torn Package',
    prevState: 'Sent for Delivery',
    updatedBy: 'Sagar (Rider)',
    lastUpdated: '18 May 2026',
  },
  {
    sn: 3,
    date: '16 May 2026',
    trackingId: 'TRK-001236',
    sender: 'Madan Krishna',
    senderPhone: '+977 9860000003',
    receiver: 'Gopal Hari',
    receiverPhone: '+977 9845000003',
    weight: '3 KG',
    cod: 'Rs. 4,800',
    packageNote: 'Lost Parcel',
    prevState: 'In Transit',
    updatedBy: 'Admin Team',
    lastUpdated: '17 May 2026',
  },
  {
    sn: 4,
    date: '15 May 2026',
    trackingId: 'TRK-001237',
    sender: 'Kalpana Sen',
    senderPhone: '+977 9818000004',
    receiver: 'Rita Shah',
    receiverPhone: '+977 9802000004',
    weight: '0.8 KG',
    cod: 'Rs. 800',
    packageNote: 'Water Damage',
    prevState: 'Arrived at Branch',
    updatedBy: 'Ram KC (Rider)',
    lastUpdated: '16 May 2026',
  },
  {
    sn: 5,
    date: '14 May 2026',
    trackingId: 'TRK-001238',
    sender: 'Nabin Thapa',
    senderPhone: '+977 9843000005',
    receiver: 'Melina Rai',
    receiverPhone: '+977 9816000005',
    weight: '2.5 KG',
    cod: 'Rs. 3,500',
    packageNote: 'Damaged Box',
    prevState: 'Ready to Return',
    updatedBy: 'Admin Team',
    lastUpdated: '15 May 2026',
  },
]

const TABLE_HEADERS = [
  'SN', 'Date', 'Tracking ID', 'Sender', 'Receiver',
  'Weight', 'COD', 'Package', 'Previous State', 'Updated By', 'Last Updated',
]

export default function LossAndDamage(_: Props) {
  const [search, setSearch] = useState('')

  return (
    <div className="flex flex-col gap-4 pb-6 w-full">
      {/* Page Header */}
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[24px] font-semibold leading-8 text-[#030712]" role="heading" aria-level={1}>
            Loss and Damage
          </div>
          <p className="text-sm text-[#6B7280] mt-0.5">
            Track and manage parcels affected by loss or damage across the hub network.
          </p>
        </div>
      </header>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Search */}
        <label className="flex flex-1 min-w-[200px] h-9 items-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-3 focus-within:border-[#C2410C] transition-colors">
          <img src={searchIcon} alt="" className="h-4 w-4 shrink-0 opacity-50" />
          <input
            type="search"
            placeholder="Search tracking id, sender, receiver..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm text-[#030712] outline-none placeholder:text-[#9CA3AF]"
          />
        </label>

        {/* Action buttons */}
        <button
          type="button"
          className="h-9 px-4 rounded-md border border-[#D1D5DB] bg-white text-sm font-medium text-[#374151] hover:bg-[#F9FAFB] transition-colors inline-flex items-center gap-1.5 shrink-0"
        >
          Change to Previous State
        </button>
        <button
          type="button"
          className="h-9 px-3 rounded-md border border-[#D1D5DB] bg-white text-sm font-medium text-[#374151] hover:bg-[#F9FAFB] transition-colors inline-flex items-center gap-1.5 shrink-0"
        >
          <Download size={15} />
          Download
        </button>
        <button
          type="button"
          className="h-9 px-3 rounded-md border border-[#D1D5DB] bg-white text-sm font-medium text-[#374151] hover:bg-[#F9FAFB] transition-colors inline-flex items-center gap-1.5 shrink-0"
        >
          <Printer size={15} />
          Print
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-[#D1D5DB] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1300px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#D1D5DB] bg-[#F9FAFB]">
                <th className="px-4 py-3 w-10">
                  <input type="checkbox" className="w-4 h-4 rounded accent-[#C2410C]" />
                </th>
                {TABLE_HEADERS.map((h) => (
                  <th key={h} className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sampleRows.map((row) => (
                <tr
                  key={row.sn}
                  className="border-b border-[#D1D5DB] last:border-b-0 hover:bg-[#FFFAF6] transition-colors"
                >
                  <td className="px-4 py-3">
                    <input type="checkbox" className="w-4 h-4 rounded accent-[#C2410C]" />
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{row.sn}</td>
                  <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{row.date}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-[#C2410C] whitespace-nowrap cursor-pointer hover:underline">
                    {row.trackingId}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm font-medium text-[#030712]">{row.sender}</div>
                    <div className="text-xs text-[#6B7280] mt-0.5">{row.senderPhone}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm font-medium text-[#030712]">{row.receiver}</div>
                    <div className="text-xs text-[#6B7280] mt-0.5">{row.receiverPhone}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{row.weight}</td>
                  <td className="px-4 py-3 text-sm font-medium text-[#030712] whitespace-nowrap">{row.cod}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="text-xs font-medium text-[#A16207]">{row.packageNote}</span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-[#F3F4F6] text-[#6B7280] border border-[#D1D5DB]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] shrink-0" />
                      {row.prevState}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{row.updatedBy}</td>
                  <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{row.lastUpdated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <Pagination totalResults={80} />
    </div>
  )
}
