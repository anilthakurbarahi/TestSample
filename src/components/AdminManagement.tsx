import { useState } from 'react'
import { Plus, Edit } from 'lucide-react'
import Pagination from './shared/Pagination'
import searchIcon from '../assets/MagnifyingGlass.svg'
import caretDownIcon from '../assets/tabler_caret-down-filled.svg'

type TabType = 'All' | 'Active'

const TABS: TabType[] = ['All', 'Active']

interface Admin {
  id: number
  name: string
  phone: string
  location: string
  position: string
  joined: string
  status: 'Active' | 'Inactive'
}

const ADMINS: Admin[] = [
  { id: 1, name: 'Abishek Thapa', phone: '+977 9841000001', location: 'Kathmandu', position: 'Supervisor', joined: '10 Jan 2026', status: 'Active' },
  { id: 2, name: 'Sita Sharma', phone: '+977 9801000002', location: 'Lalitpur', position: 'Manager', joined: '15 Feb 2026', status: 'Active' },
  { id: 3, name: 'Rajan KC', phone: '+977 9851000003', location: 'Pokhara', position: 'Admin', joined: '20 Mar 2026', status: 'Inactive' },
  { id: 4, name: 'Binod Dev', phone: '+977 9813000004', location: 'Chitwan', position: 'Supervisor', joined: '5 Apr 2026', status: 'Active' },
  { id: 5, name: 'Nisha Rai', phone: '+977 9860000005', location: 'Bhaktapur', position: 'Manager', joined: '12 May 2026', status: 'Active' },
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

function SelectFilter({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="relative flex flex-col gap-1.5">
      <select className="h-9 w-full appearance-none rounded-md border border-[#D1D5DB] bg-white pl-3 pr-8 text-sm text-[#374151] outline-none transition-colors focus:border-[#C2410C]">
        <option>{label}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <img src={caretDownIcon} alt="" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
    </label>
  )
}

export default function AdminManagement(_: { setView?: (v: any) => void }) {
  const [activeTab, setActiveTab] = useState<TabType>('All')
  const [search, setSearch] = useState('')
  const [checkedAll, setCheckedAll] = useState(false)
  const [checked, setChecked] = useState<Record<number, boolean>>({})

  const filtered = ADMINS.filter((a) => {
    if (activeTab === 'Active' && a.status !== 'Active') return false
    if (search) {
      const q = search.toLowerCase()
      return (
        a.name.toLowerCase().includes(q) ||
        a.phone.includes(q) ||
        a.location.toLowerCase().includes(q)
      )
    }
    return true
  })

  function toggleAll() {
    const next = !checkedAll
    setCheckedAll(next)
    const map: Record<number, boolean> = {}
    filtered.forEach((a) => { map[a.id] = next })
    setChecked(map)
  }

  function toggleOne(id: number) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="space-y-6 pb-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-6">
        <div>
          <div className="text-[24px] font-semibold leading-8 text-[#030712]" role="heading" aria-level={1}>
            Admin Management
          </div>
          <p className="mt-0.5 text-sm text-[#6B7280]">Oversee admin accounts and track performance metrics.</p>
        </div>
        <button className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md bg-[#C2410C] px-4 text-sm font-medium text-white transition-colors hover:bg-[#9A3412]">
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
        <div className="flex-1 relative">
          <img src={searchIcon} alt="" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, location..."
            className="h-9 w-full rounded-md border border-[#D1D5DB] bg-white pl-9 pr-3 text-sm text-[#030712] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#C2410C]"
          />
        </div>
        <SelectFilter label="Select Position" options={['Admin', 'Manager', 'Supervisor']} />
        <SelectFilter label="Select Location" options={['Kathmandu', 'Lalitpur', 'Pokhara', 'Chitwan', 'Bhaktapur']} />
        <SelectFilter label="Select Status" options={['Active', 'Inactive']} />
      </div>

      {/* Table */}
      <div className="rounded-lg border border-[#D1D5DB] bg-white overflow-x-auto">
          <table className="w-full min-w-[1040px]">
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
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Position</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Joined</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Status</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((admin, idx) => (
                <tr key={admin.id} className="h-[68px] border-b border-[#D1D5DB] last:border-b-0 hover:bg-[#FFFAF6]">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={!!checked[admin.id]}
                      onChange={() => toggleOne(admin.id)}
                      className="w-4 h-4 rounded border-[#D1D5DB] accent-[#C2410C]"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{String(idx + 1).padStart(2, '0')}</td>
                  <td className="px-4 py-3">
                    <div className="text-sm font-semibold text-[#030712]">{admin.name}</div>
                    <div className="mt-0.5 text-xs text-[#6B7280]">ID: PMA-{String(admin.id).padStart(4, '0')}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{admin.phone}</td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{admin.location}</td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{admin.position}</td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{admin.joined}</td>
                  <td className="px-4 py-3">
                    <StatusPill status={admin.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="h-8 px-3 border border-[#C2410C] bg-[#FFF7ED] text-[#C2410C] rounded-md text-xs font-medium hover:bg-[#FFEDD5] transition-colors inline-flex items-center gap-1">
                        <Edit size={13} />
                        Edit
                      </button>
                      <button className="h-8 px-3 border border-[#C2410C] bg-[#FFF7ED] text-[#C2410C] rounded-md text-xs font-medium hover:bg-[#FFEDD5] transition-colors">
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
      <Pagination totalResults={47} />
    </div>
  )
}
