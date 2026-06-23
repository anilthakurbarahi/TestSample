import { useState } from 'react'
import { Plus, Edit } from 'lucide-react'
import Pagination from './shared/Pagination'
import searchIcon from '../assets/MagnifyingGlass.svg'
import caretDownIcon from '../assets/tabler_caret-down-filled.svg'

type TabType = 'All' | 'Active'

const TABS: TabType[] = ['All', 'Active']

interface Rider {
  id: number
  name: string
  phone: string
  location: string
  totalOrders: number
  delivered: number
  returned: number
  payment: string
  status: 'Active' | 'Inactive'
  joined: string
}

const RIDERS: Rider[] = [
  { id: 1, name: 'Sagar Thapa', phone: '+977 9841111111', location: 'Kathmandu', totalOrders: 45, delivered: 40, returned: 5, payment: 'Rs. 8,500', status: 'Active', joined: '5 Jan 2026' },
  { id: 2, name: 'Ram KC', phone: '+977 9801222222', location: 'Lalitpur', totalOrders: 32, delivered: 28, returned: 4, payment: 'Rs. 6,200', status: 'Active', joined: '10 Feb 2026' },
  { id: 3, name: 'Sameer Lama', phone: '+977 9860333333', location: 'Pokhara', totalOrders: 58, delivered: 50, returned: 8, payment: 'Rs. 12,000', status: 'Active', joined: '20 Mar 2026' },
  { id: 4, name: 'Kiran Dev', phone: '+977 9818444444', location: 'Chitwan', totalOrders: 21, delivered: 18, returned: 3, payment: 'Rs. 4,100', status: 'Inactive', joined: '1 Apr 2026' },
  { id: 5, name: 'Mandip Giri', phone: '+977 9843555555', location: 'Bhaktapur', totalOrders: 67, delivered: 60, returned: 7, payment: 'Rs. 14,800', status: 'Active', joined: '15 May 2026' },
]

function StatusPill({ status }: { status: 'Active' | 'Inactive' }) {
  if (status === 'Active') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
        Active
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-[#F3F4F6] text-[#6B7280] border border-[#D1D5DB]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#6B7280]" />
      Inactive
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

export default function RiderManagement(_: { setView?: (v: any) => void }) {
  const [activeTab, setActiveTab] = useState<TabType>('All')
  const [search, setSearch] = useState('')
  const [checkedAll, setCheckedAll] = useState(false)
  const [checked, setChecked] = useState<Record<number, boolean>>({})

  const filtered = RIDERS.filter((r) => {
    if (activeTab === 'Active' && r.status !== 'Active') return false
    if (search) {
      const q = search.toLowerCase()
      return (
        r.name.toLowerCase().includes(q) ||
        r.phone.includes(q) ||
        r.location.toLowerCase().includes(q)
      )
    }
    return true
  })

  function toggleAll() {
    const next = !checkedAll
    setCheckedAll(next)
    const map: Record<number, boolean> = {}
    filtered.forEach((r) => { map[r.id] = next })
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
            Rider Management
          </div>
          <p className="mt-0.5 text-sm text-[#6B7280]">Manage rider accounts and monitor delivery metrics.</p>
        </div>
        <button className="h-9 px-4 bg-[#C2410C] text-white rounded-md text-sm font-medium hover:bg-[#9A3412] transition-colors inline-flex items-center gap-1.5">
          <Plus size={16} />
          Add New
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
                placeholder="Search name, phone, location..."
                className="h-9 w-full pl-9 pr-3 border border-[#D1D5DB] bg-white rounded-md text-sm focus:outline-none focus:border-[#C2410C] text-[#030712] placeholder-[#9CA3AF]"
              />
            </label>
        <div className="w-[170px]"><SelectBox label="Select Location" options={['Kathmandu', 'Lalitpur', 'Pokhara', 'Chitwan', 'Bhaktapur']} /></div>
        <div className="w-[150px]"><SelectBox label="Select Status" options={['Active', 'Inactive']} /></div>
        <div className="w-[150px]"><SelectBox label="Select Payment" options={['Paid', 'Due', 'Hold']} /></div>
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
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Name</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Phone</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Location</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Parcels</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Payment</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Status</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Joined</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((rider, idx) => (
                <tr key={rider.id} className="h-[68px] border-b border-[#D1D5DB] last:border-b-0 hover:bg-[#FFFAF6]">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={!!checked[rider.id]}
                      onChange={() => toggleOne(rider.id)}
                      className="w-4 h-4 rounded border-[#D1D5DB] accent-[#C2410C]"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{idx + 1}</td>
                  <td className="px-4 py-3 text-sm text-[#030712] font-medium">{rider.name}</td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{rider.phone}</td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{rider.location}</td>
                  <td className="px-4 py-3">
                    <div className="text-xs font-medium text-[#6B7280] uppercase">Total Orders: {rider.totalOrders}</div>
                    <div className="text-xs font-medium text-[#6B7280] uppercase">Delivered: {rider.delivered}</div>
                    <div className="text-xs font-medium text-[#6B7280] uppercase">Returned: {rider.returned}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{rider.payment}</td>
                  <td className="px-4 py-3">
                    <StatusPill status={rider.status} />
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{rider.joined}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="h-9 px-4 border border-[#C2410C] bg-[#FFF7ED] text-[#C2410C] rounded-md text-sm font-medium hover:bg-[#FFEDD5] transition-colors inline-flex items-center gap-1.5">
                        <Edit size={14} />
                        Edit
                      </button>
                      <button className="h-9 px-4 border border-[#C2410C] bg-[#FFF7ED] text-[#C2410C] rounded-md text-sm font-medium hover:bg-[#FFEDD5] transition-colors">
                        Update Password
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>

      {/* Pagination */}
      <Pagination totalResults={63} />
    </div>
  )
}
