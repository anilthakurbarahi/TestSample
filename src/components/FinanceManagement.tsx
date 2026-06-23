import { useState } from 'react'
import { Plus } from 'lucide-react'
import Pagination from './shared/Pagination'
import searchIcon from '../assets/MagnifyingGlass.svg'
import caretDownIcon from '../assets/tabler_caret-down-filled.svg'

type TabType = 'Rider' | 'Vendor'

const TABS: TabType[] = ['Rider', 'Vendor']

type StatementStatus = 'Completed' | 'Pending'

interface Statement {
  id: number
  statementId: string
  name: string
  amount: string
  settlementDate: string
  remark: string
  status: StatementStatus
}

const STATEMENTS: Statement[] = [
  { id: 1, statementId: 'STM-2026-001', name: 'Sagar Thapa', amount: 'Rs. 12,500', settlementDate: '15 Jun 2026', remark: 'Monthly Settlement', status: 'Completed' },
  { id: 2, statementId: 'STM-2026-002', name: 'Ram KC', amount: 'Rs. 8,200', settlementDate: '14 Jun 2026', remark: 'Weekly Payout', status: 'Completed' },
  { id: 3, statementId: 'STM-2026-003', name: 'Sameer Lama', amount: 'Rs. 15,800', settlementDate: '13 Jun 2026', remark: 'Monthly Settlement', status: 'Pending' },
  { id: 4, statementId: 'STM-2026-004', name: 'Kiran Dev', amount: 'Rs. 4,100', settlementDate: '12 Jun 2026', remark: 'Weekly Payout', status: 'Pending' },
  { id: 5, statementId: 'STM-2026-005', name: 'Mandip Giri', amount: 'Rs. 19,200', settlementDate: '11 Jun 2026', remark: 'Monthly Settlement', status: 'Completed' },
]

function StatusPill({ status }: { status: StatementStatus }) {
  if (status === 'Completed') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
        Completed
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-[#FEF3C7] text-[#A16207] border border-[#FCD34D]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#A16207]" />
      Pending
    </span>
  )
}

function AmountText({ amount, status }: { amount: string; status: StatementStatus }) {
  return (
    <span className={`text-sm font-semibold ${status === 'Completed' ? 'text-[#15803D]' : 'text-[#A16207]'}`}>
      {amount}
    </span>
  )
}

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

export default function FinanceManagement(_: { setView?: (v: any) => void }) {
  const [activeTab, setActiveTab] = useState<TabType>('Rider')
  const [search, setSearch] = useState('')
  const [checkedAll, setCheckedAll] = useState(false)
  const [checked, setChecked] = useState<Record<number, boolean>>({})

  const filtered = STATEMENTS.filter((s) => {
    if (search) {
      const q = search.toLowerCase()
      return (
        s.name.toLowerCase().includes(q) ||
        s.statementId.toLowerCase().includes(q)
      )
    }
    return true
  })

  function toggleAll() {
    const next = !checkedAll
    setCheckedAll(next)
    const map: Record<number, boolean> = {}
    filtered.forEach((s) => { map[s.id] = next })
    setChecked(map)
  }

  function toggleOne(id: number) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="space-y-6 pb-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[24px] font-semibold leading-8 text-[#030712]" role="heading" aria-level={1}>
            Finance Management
          </div>
          <p className="mt-0.5 text-sm text-[#6B7280]">Manage financial accounts and monitor performance indicators.</p>
        </div>
        <button className="h-9 px-4 bg-[#C2410C] text-white rounded-md text-sm font-medium hover:bg-[#9A3412] transition-colors inline-flex items-center gap-1.5">
          <Plus size={16} />
          Create Report
        </button>
      </div>

      {/* Tabs */}
      <div className="flex w-full overflow-hidden rounded-lg border border-[#D1D5DB] bg-white">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 min-w-0 h-9 px-3 text-center text-xs font-medium transition-colors ${
              i < TABS.length - 1 ? 'border-r border-[#D1D5DB]' : ''
            } ${
              activeTab === tab
                ? 'bg-[#FFEDD5] text-[#C2410C] font-semibold'
                : 'bg-white text-[#6B7280] hover:bg-[#F9FAFB]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
            <label className="relative block flex-1">
              <img src={searchIcon} alt="" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, phone, statement ID..."
                className="h-9 w-full pl-9 pr-3 border border-[#D1D5DB] bg-white rounded-md text-sm focus:outline-none focus:border-[#C2410C] text-[#030712] placeholder-[#9CA3AF]"
              />
            </label>
        <div className="w-[150px]"><SelectBox label="Select Status" options={['Completed', 'Pending']} /></div>
        <div className="w-[190px]"><SelectBox label="Select Type" options={['Monthly Settlement', 'Weekly Payout']} /></div>
        <div className="w-[170px]"><SelectBox label="Select Date Range" options={['Today', 'This Week', 'This Month']} /></div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-[#D1D5DB] bg-white overflow-x-auto">
          <table className="w-full min-w-[1060px]">
            <thead className="bg-[#F9FAFB]">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={checkedAll}
                    onChange={toggleAll}
                    className="w-4 h-4 rounded border-[#D1D5DB] accent-[#C2410C]"
                  />
                </th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">SN</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Statement ID</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Name</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Amount</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Settlement Date</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Remark</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((stmt, idx) => (
                <tr key={stmt.id} className="h-[68px] border-b border-[#D1D5DB] last:border-b-0 hover:bg-[#FFFAF6]">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={!!checked[stmt.id]}
                      onChange={() => toggleOne(stmt.id)}
                      className="w-4 h-4 rounded border-[#D1D5DB] accent-[#C2410C]"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{idx + 1}</td>
                  <td className="px-4 py-3 text-sm text-[#030712] font-medium">{stmt.statementId}</td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{stmt.name}</td>
                  <td className="px-4 py-3">
                    <AmountText amount={stmt.amount} status={stmt.status} />
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{stmt.settlementDate}</td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{stmt.remark}</td>
                  <td className="px-4 py-3">
                    <StatusPill status={stmt.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>

      {/* Pagination */}
      <Pagination totalResults={84} />
    </div>
  )
}
