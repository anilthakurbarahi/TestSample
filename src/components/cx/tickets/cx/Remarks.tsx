import { useMemo, useState } from 'react'
import { MoreVertical, Plus } from 'lucide-react'
import Pagination from '../../../shared/Pagination'
import searchIcon from '../../../../assets/MagnifyingGlass.svg'
import caretDownIcon from '../../../../assets/tabler_caret-down-filled.svg'

type RemarkStatus = 'All' | 'Follow Up' | 'Important' | 'Responded' | 'Closed'

const TABS: Array<{ label: RemarkStatus; count: number }> = [
  { label: 'All', count: 320 },
  { label: 'Follow Up', count: 82 },
  { label: 'Important', count: 34 },
  { label: 'Responded', count: 190 },
  { label: 'Closed', count: 120 },
]

const REMARKS = [
  { id: 'RMK-0001', customer: 'Customer Name', subject: 'Parcel Delay', type: 'Complaint', priority: 'High', status: 'Follow Up', assignedTo: 'Support Team', createdAt: '18 May 2026' },
  { id: 'RMK-0002', customer: 'Binod Adhikari', subject: 'Rider feedback', type: 'Feedback', priority: 'Medium', status: 'Responded', assignedTo: 'CX Team', createdAt: '19 May 2026' },
  { id: 'RMK-0003', customer: 'Prerna Shrestha', subject: 'Payment remark', type: 'Billing', priority: 'Low', status: 'Closed', assignedTo: 'Finance', createdAt: '20 May 2026' },
]

function SelectBox({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="relative block">
      <select className="h-9 w-full appearance-none rounded-md border border-[#D1D5DB] bg-white px-3 pr-8 text-sm text-[#6B7280] outline-none transition-colors focus:border-[#C2410C]">
        <option>{label}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <img src={caretDownIcon} alt="" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-70" />
    </label>
  )
}

function PriorityPill({ value }: { value: string }) {
  const tone = value === 'High' ? 'bg-[#FEE2E2] text-[#DC2626]' : value === 'Medium' ? 'bg-[#FEF3C7] text-[#A16207]' : 'bg-[#DBEAFE] text-[#1D4ED8]'
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>{value}</span>
}

export default function Remarks(_: { setView?: (v: any) => void }) {
  const [activeTab, setActiveTab] = useState<RemarkStatus>('All')
  const [search, setSearch] = useState('')

  const rows = useMemo(() => {
    return REMARKS.filter((remark) => {
      const tabMatch = activeTab === 'All' || remark.status === activeTab
      const query = search.trim().toLowerCase()
      const searchMatch =
        !query ||
        remark.id.toLowerCase().includes(query) ||
        remark.customer.toLowerCase().includes(query) ||
        remark.subject.toLowerCase().includes(query)

      return tabMatch && searchMatch
    })
  }, [activeTab, search])

  return (
    <section className="space-y-6 pb-6">
      <header className="flex items-start justify-between gap-6">
        <div>
          <div className="text-[24px] font-bold uppercase leading-8 text-[#111827]" role="heading" aria-level={1}>
            Remarks
          </div>
          <p className="mt-0.5 text-sm text-[#64748B]">Manage customer remarks and follow up.</p>
        </div>
        <button className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md bg-[#C2410C] px-4 text-sm font-medium text-white transition-colors hover:bg-[#9A3412]">
          Add New Remarks
          <Plus size={16} />
        </button>
      </header>

      <nav className="flex w-full overflow-hidden rounded-lg border border-[#D1D5DB] bg-white">
        {TABS.map((tab) => (
          <button
            key={tab.label}
            type="button"
            onClick={() => setActiveTab(tab.label)}
            className={`h-9 flex-1 min-w-0 border-r border-[#D1D5DB] px-3 text-center text-xs font-medium uppercase last:border-r-0 ${
              activeTab === tab.label ? 'bg-[#FFEDD5] text-[#C2410C]' : 'bg-white text-[#4B5563] hover:bg-[#F9FAFB]'
            }`}
          >
            {tab.label} {tab.count}
          </button>
        ))}
      </nav>

      <section className="flex items-center gap-3">
        <label className="relative block flex-1">
          <img src={searchIcon} alt="" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search remarks id, customer, subject"
            className="h-9 w-full rounded-md border border-[#D1D5DB] bg-white pl-9 pr-3 text-sm text-[#111827] outline-none placeholder:text-[#6B7280] focus:border-[#C2410C]"
          />
        </label>
        <div className="w-[150px]"><SelectBox label="Select Type" options={['Complaint', 'Feedback', 'Billing']} /></div>
        <div className="w-[150px]"><SelectBox label="Select Priority" options={['High', 'Medium', 'Low']} /></div>
        <div className="w-[150px]"><SelectBox label="Select Status" options={['Follow Up', 'Responded', 'Closed']} /></div>
        <div className="w-[170px]"><SelectBox label="Select Date Range" options={['Today', 'This Week', 'This Month']} /></div>
        <button className="h-9 rounded-md border border-[#D1D5DB] bg-white px-3 text-sm font-medium text-[#111827] hover:bg-[#F9FAFB]">Reset</button>
      </section>

      <section className="rounded-lg border border-[#D1D5DB] bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1060px] border-collapse">
            <thead className="bg-[#F9FAFB]">
              <tr>
                <th className="w-12 px-4 py-4 text-left"><input type="checkbox" className="h-4 w-4 accent-[#C2410C]" /></th>
                {['SN', 'Remark ID', 'Customer', 'Subject', 'Type', 'Priority', 'Status', 'Assigned To', 'Created At', 'Action'].map((heading) => (
                  <th key={heading} className="px-3 py-4 text-left text-[11px] font-bold uppercase text-[#4B5563]">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((remark, index) => (
                <tr key={remark.id} className="h-[68px] border-b border-[#D1D5DB] text-sm text-[#111827] hover:bg-[#FFFAF6]">
                  <td className="px-4 py-3"><input type="checkbox" className="h-4 w-4 accent-[#C2410C]" /></td>
                  <td className="px-3 py-3">{index + 1}</td>
                  <td className="px-3 py-3 font-medium">{remark.id}</td>
                  <td className="px-3 py-3">{remark.customer}</td>
                  <td className="px-3 py-3">{remark.subject}</td>
                  <td className="px-3 py-3">{remark.type}</td>
                  <td className="px-3 py-3"><PriorityPill value={remark.priority} /></td>
                  <td className="px-3 py-3">{remark.status}</td>
                  <td className="px-3 py-3">{remark.assignedTo}</td>
                  <td className="px-3 py-3">{remark.createdAt}</td>
                  <td className="px-3 py-3"><button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-[#F3F4F6]"><MoreVertical size={16} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Pagination totalResults={320} />
    </section>
  )
}
