import { useState } from 'react'
import { Download, MoreVertical, Plus, Printer } from 'lucide-react'
import searchIcon from '../assets/MagnifyingGlass.svg'
import caretDownIcon from '../assets/tabler_caret-down-filled.svg'

const sampleRows = [
  {
    id: 'TRK-8821932',
    origin: 'KTHMANDU',
    sender: 'Abishek Thapa',
    senderPhone: '+977 9841******',
    receiver: 'Abishek Thapa',
    receiverPhone: '+977 9841******',
    address: 'Pokhara',
    route: 'Lalitpur - Inner',
    finance: { cod: '1500.0', charge: '129' },
    weight: '1 Kg',
    status: 'Delivered',
    statusKey: 'green',
  },
  {
    id: 'TRK-8821932',
    origin: 'Lalitpur',
    sender: 'Abishek Thapa',
    senderPhone: '+977 9841******',
    receiver: 'Abishek Thapa',
    receiverPhone: '+977 9841******',
    address: 'Butwal',
    route: 'Internal - Kathmandu',
    finance: { cod: '1200.0', charge: '129' },
    weight: '1 Kg',
    status: 'Arrived',
    statusKey: 'blue',
  },
  {
    id: 'TRK-8821932',
    origin: 'Pokhara Hub',
    sender: 'Abishek Thapa',
    senderPhone: '+977 9841******',
    receiver: 'Abishek Thapa',
    receiverPhone: '+977 9841******',
    address: 'Lekhnath',
    route: 'Imadol-Kalanki',
    finance: { cod: '0.0', charge: '129' },
    weight: '1 Kg',
    status: 'In Transit',
    statusKey: 'amber',
  },
  {
    id: 'TRK-8821932',
    origin: 'Chitwan branch',
    sender: 'Abishek Thapa',
    senderPhone: '+977 9841******',
    receiver: 'Abishek Thapa',
    receiverPhone: '+977 9841******',
    address: 'Bardibas',
    route: 'KTM-Maharajgunj',
    finance: { cod: '0.0', charge: '129' },
    weight: '1 Kg',
    status: 'Arrived',
    statusKey: 'blue',
  },
  {
    id: 'TRK-8821932',
    origin: 'Pokhara Hub',
    sender: 'Abishek Thapa',
    senderPhone: '+977 9841******',
    receiver: 'Abishek Thapa',
    receiverPhone: '+977 9841******',
    address: 'Koteshor',
    route: 'Imadol-Koteshwor',
    finance: { cod: '1500.0', charge: '129' },
    weight: '1 Kg',
    status: 'Arrived',
    statusKey: 'blue',
  },
]

const tabs = ['All', 'Pickup order', 'Ready to pick', 'Inprogress', 'Delivered', 'Failed', 'RTV', 'Cancelled']

const filters = [
  { label: 'Origin Hub', placeholder: 'Select Hub' },
  { label: 'Raider Name', placeholder: 'Type name.....' },
  { label: 'Route', placeholder: 'Select Route' },
  { label: 'Destination Hub', placeholder: 'Select Hub' },
  { label: 'Current Status', placeholder: 'Select status' },
  { label: 'Order Type', placeholder: 'Standard' },
  { label: 'Date Range', placeholder: '17/05/2026' },
  { label: 'Vendor', placeholder: 'All Vendors' },
  { label: 'Operation Dept', placeholder: 'All Departments' },
]

type Props = {
  setView?: (v: any) => void
}

function FilterControl({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="flex min-w-[160px] flex-1 flex-col gap-1.5">
      <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">{label}</span>
      <button
        type="button"
        className="flex h-9 w-full items-center justify-between rounded-md border border-[#D1D5DB] bg-white px-3 text-left text-sm text-[#6B7280] transition-colors hover:border-[#C2410C] hover:bg-[#FFF7ED]"
      >
        <span className="truncate">{placeholder}</span>
        <img src={caretDownIcon} alt="" className="h-4 w-4 shrink-0 opacity-60" />
      </button>
    </label>
  )
}

function StatusPill({ statusKey, status }: { statusKey: string; status: string }) {
  const styles =
    statusKey === 'green'
      ? 'bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]'
      : statusKey === 'blue'
        ? 'bg-[#DBEAFE] text-[#1D4ED8] border border-[#93C5FD]'
        : 'bg-[#FEF3C7] text-[#A16207] border border-[#FCD34D]'

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
        statusKey === 'green' ? 'bg-[#15803D]' : statusKey === 'blue' ? 'bg-[#1D4ED8]' : 'bg-[#A16207]'
      }`} />
      {status}
    </span>
  )
}

export default function Orders({ setView }: Props) {
  const [activeTab, setActiveTab] = useState('All')

  return (
    <section className="flex w-full flex-col gap-4 pb-6">
      <header className="flex w-full items-start justify-between gap-6">
        <div className="flex flex-col items-start gap-1">
          <div className="text-[24px] font-semibold leading-8 text-[#030712]" role="heading" aria-level={1}>
            Orders
          </div>
          <p className="text-sm text-[#6B7280]">Manage and track package orders across the network.</p>
        </div>
      </header>

      {/* Status tabs */}
      <nav className="flex w-full overflow-hidden rounded-lg border border-[#D1D5DB] bg-white">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex-1 min-w-0 h-9 border-r border-[#D1D5DB] px-3 text-center text-xs font-medium last:border-r-0 transition-colors ${
              activeTab === tab
                ? 'bg-[#FFEDD5] text-[#C2410C] font-semibold'
                : 'bg-white text-[#6B7280] hover:bg-[#F9FAFB]'
            }`}
          >
            <span className="block truncate">{tab}</span>
          </button>
        ))}
      </nav>

      {/* Filters */}
      <section className="rounded-lg border border-[#D1D5DB] bg-white p-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
          {filters.map((filter) => (
            <FilterControl key={filter.label} {...filter} />
          ))}
          <div className="flex items-end">
            <button
              type="button"
              className="h-9 w-full rounded-md border border-[#C2410C] bg-[#FFF7ED] px-4 text-sm font-medium text-[#C2410C] hover:bg-[#FFEDD5] transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </section>

      {/* Action toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setView?.('new-order')}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#C2410C] px-4 text-sm font-medium text-white hover:bg-[#9A3412] transition-colors"
          >
            <Plus size={15} />
            New Order
          </button>
          <button
            type="button"
            className="h-9 rounded-md border border-[#D1D5DB] bg-white px-4 text-sm font-medium text-[#374151] hover:bg-[#F9FAFB] transition-colors"
          >
            Bulk Order
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-3 text-sm font-medium text-[#374151] hover:bg-[#F9FAFB] transition-colors"
          >
            <Download size={15} />
            Download
          </button>
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#D1D5DB] bg-white px-3 text-sm font-medium text-[#374151] hover:bg-[#F9FAFB] transition-colors"
          >
            <Printer size={15} />
            Print
          </button>
        </div>
      </div>

      {/* Search */}
      <label className="flex h-9 items-center gap-2 rounded-md border border-[#D1D5DB] bg-white px-3 focus-within:border-[#C2410C] transition-colors">
        <img src={searchIcon} alt="" className="h-4 w-4 opacity-50" />
        <input
          type="search"
          placeholder="Search tracking id, sender, receiver..."
          className="min-w-0 flex-1 bg-transparent text-sm text-[#030712] outline-none placeholder:text-[#9CA3AF]"
        />
      </label>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-[#D1D5DB] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#D1D5DB] bg-[#F9FAFB]">
                {['Tracking ID', 'Origin', 'Sender', 'Receiver', 'Address', 'Route', 'Finance', 'Weight', 'Status', 'Action'].map(
                  (heading) => (
                    <th key={heading} className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                      {heading}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {sampleRows.map((row, index) => (
                <tr key={`${row.id}-${index}`} className="border-b border-[#D1D5DB] last:border-b-0 hover:bg-[#FFFAF6] transition-colors">
                  <td className="px-4 py-3 text-sm font-semibold text-[#C2410C] cursor-pointer hover:underline">{row.id}</td>
                  <td className="px-4 py-3 text-sm font-medium text-[#030712]">{row.origin}</td>
                  <td className="px-4 py-3">
                    <div className="text-sm font-medium text-[#030712]">{row.sender}</div>
                    <div className="text-xs text-[#6B7280] mt-0.5">{row.senderPhone}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm font-medium text-[#030712]">{row.receiver}</div>
                    <div className="text-xs text-[#6B7280] mt-0.5">{row.receiverPhone}</div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-[#030712]">{row.address}</td>
                  <td className="px-4 py-3 text-sm font-medium text-[#030712]">{row.route}</td>
                  <td className="px-4 py-3">
                    <div className="text-sm font-medium text-[#030712]">COD: {row.finance.cod}</div>
                    <div className="text-xs text-[#6B7280] mt-0.5">D. Charge: {row.finance.charge}</div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-[#030712]">{row.weight}</td>
                  <td className="px-4 py-3">
                    <StatusPill status={row.status} statusKey={row.statusKey} />
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-[#6B7280] hover:border-[#D1D5DB] hover:bg-[#F9FAFB] transition-all"
                      aria-label={`Open actions for ${row.id}`}
                    >
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <PaginationBar totalResults={97} setView={setView} />
    </section>
  )
}

function PaginationBar({ totalResults: _totalResults }: { totalResults: number; setView?: (v: 'new-order') => void }) {
  const [currentPage, setCurrentPage] = useState(1)
  const pageNumbers = [1, 2, 3]

  return (
    <footer className="flex items-center justify-end rounded-lg border border-[#D1D5DB] bg-white px-4 py-3">
      <div className="flex items-center gap-1">
        {pageNumbers.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => setCurrentPage(page)}
            className={`h-8 w-8 rounded-md text-xs font-medium transition-all ${
              page === currentPage
                ? 'bg-[#C2410C] text-white border border-[#C2410C]'
                : 'border border-[#D1D5DB] bg-white text-[#6B7280] hover:bg-[#FFEDD5] hover:text-[#C2410C] hover:border-[#FDBA74]'
            }`}
          >
            {page}
          </button>
        ))}
      </div>
    </footer>
  )
}
