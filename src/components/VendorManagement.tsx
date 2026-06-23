import { useState } from 'react'
import { Plus } from 'lucide-react'
import Pagination from './shared/Pagination'
import searchIcon from '../assets/MagnifyingGlass.svg'
import caretDownIcon from '../assets/tabler_caret-down-filled.svg'

type TabType = 'All' | 'High Volume Client' | 'Active Client' | 'COD Pending'

const TABS: TabType[] = ['All', 'High Volume Client', 'Active Client', 'COD Pending']

interface Vendor {
  id: number
  client: string
  phone: string
  location: string
  totalOrders: number
  delivered: number
  returned: number
  codDue: string
  status: 'Active' | 'Inactive'
  joined: string
  lastOrdered: string
}

const VENDORS: Vendor[] = [
  { id: 1, client: 'Sunrise Traders', phone: '+977 9801000101', location: 'Kathmandu', totalOrders: 120, delivered: 100, returned: 20, codDue: 'Rs. 15,000', status: 'Active', joined: '10 Jan 2026', lastOrdered: '15 Jun 2026' },
  { id: 2, client: 'Mountain Goods', phone: '+977 9813000202', location: 'Lalitpur', totalOrders: 85, delivered: 75, returned: 10, codDue: 'Rs. 8,200', status: 'Active', joined: '5 Feb 2026', lastOrdered: '14 Jun 2026' },
  { id: 3, client: 'Valley Mart', phone: '+977 9851000303', location: 'Pokhara', totalOrders: 210, delivered: 190, returned: 20, codDue: 'Rs. 32,000', status: 'Active', joined: '1 Mar 2026', lastOrdered: '16 Jun 2026' },
  { id: 4, client: 'Himalayan Store', phone: '+977 9841000404', location: 'Chitwan', totalOrders: 45, delivered: 38, returned: 7, codDue: 'Rs. 5,500', status: 'Inactive', joined: '20 Mar 2026', lastOrdered: '10 Jun 2026' },
  { id: 5, client: 'Peak Traders', phone: '+977 9860000505', location: 'Bhaktapur', totalOrders: 160, delivered: 145, returned: 15, codDue: 'Rs. 22,000', status: 'Active', joined: '15 Apr 2026', lastOrdered: '17 Jun 2026' },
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

export default function VendorManagement(_: { setView?: (v: any) => void }) {
  const [activeTab, setActiveTab] = useState<TabType>('All')
  const [search, setSearch] = useState('')
  const [checkedAll, setCheckedAll] = useState(false)
  const [checked, setChecked] = useState<Record<number, boolean>>({})

  const filtered = VENDORS.filter((v) => {
    if (activeTab === 'Active Client' && v.status !== 'Active') return false
    if (search) {
      const q = search.toLowerCase()
      return (
        v.client.toLowerCase().includes(q) ||
        v.phone.includes(q) ||
        v.location.toLowerCase().includes(q)
      )
    }
    return true
  })

  function toggleAll() {
    const next = !checkedAll
    setCheckedAll(next)
    const map: Record<number, boolean> = {}
    filtered.forEach((v) => { map[v.id] = next })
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
            Vendor Management
          </div>
          <p className="mt-0.5 text-sm text-[#6B7280]">Oversee client accounts, delivery statistics, and financial tracking.</p>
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
            {/* Search */}
            <div className="relative flex-1">
              <img src={searchIcon} alt="" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search client, phone, location..."
                className="h-9 w-full pl-9 pr-3 border border-[#D1D5DB] bg-white rounded-md text-sm focus:outline-none focus:border-[#C2410C] text-[#030712] placeholder-[#9CA3AF]"
              />
            </div>

            {/* Active Status */}
            <div className="relative w-[170px]">
              <select
                className="h-9 w-full appearance-none pl-3 pr-8 border border-[#D1D5DB] bg-white rounded-md text-sm text-[#374151] focus:outline-none focus:border-[#C2410C] cursor-pointer"
              >
                <option value="">Active Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <img src={caretDownIcon} alt="" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
            </div>

            {/* Company */}
            <div className="relative w-[170px]">
              <select
                className="h-9 w-full appearance-none pl-3 pr-8 border border-[#D1D5DB] bg-white rounded-md text-sm text-[#374151] focus:outline-none focus:border-[#C2410C] cursor-pointer"
              >
                <option value="">Company</option>
                <option value="sunrise-traders">Sunrise Traders</option>
                <option value="mountain-goods">Mountain Goods</option>
                <option value="valley-mart">Valley Mart</option>
                <option value="himalayan-store">Himalayan Store</option>
                <option value="peak-traders">Peak Traders</option>
              </select>
              <img src={caretDownIcon} alt="" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
            </div>

            {/* Location */}
            <div className="relative w-[170px]">
              <select
                className="h-9 w-full appearance-none pl-3 pr-8 border border-[#D1D5DB] bg-white rounded-md text-sm text-[#374151] focus:outline-none focus:border-[#C2410C] cursor-pointer"
              >
                <option value="">Location</option>
                <option value="kathmandu">Kathmandu</option>
                <option value="lalitpur">Lalitpur</option>
                <option value="pokhara">Pokhara</option>
                <option value="chitwan">Chitwan</option>
                <option value="bhaktapur">Bhaktapur</option>
              </select>
              <img src={caretDownIcon} alt="" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
            </div>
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
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Client</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Phone</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Location</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Orders</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">COD Due</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Status</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Joined</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] text-left">Last Ordered</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((vendor, idx) => (
                <tr key={vendor.id} className="h-[68px] border-b border-[#D1D5DB] last:border-b-0 hover:bg-[#FFFAF6]">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={!!checked[vendor.id]}
                      onChange={() => toggleOne(vendor.id)}
                      className="w-4 h-4 rounded border-[#D1D5DB] accent-[#C2410C]"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{idx + 1}</td>
                  <td className="px-4 py-3 text-sm text-[#030712] font-medium">{vendor.client}</td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{vendor.phone}</td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{vendor.location}</td>
                  <td className="px-4 py-3">
                    <div className="text-xs font-medium text-[#6B7280] uppercase">Total Orders: {vendor.totalOrders}</div>
                    <div className="text-xs font-medium text-[#6B7280] uppercase">Delivered: {vendor.delivered}</div>
                    <div className="text-xs font-medium text-[#6B7280] uppercase">Returned: {vendor.returned}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{vendor.codDue}</td>
                  <td className="px-4 py-3">
                    <StatusPill status={vendor.status} />
                  </td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{vendor.joined}</td>
                  <td className="px-4 py-3 text-sm text-[#030712]">{vendor.lastOrdered}</td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>

      {/* Pagination */}
      <Pagination totalResults={128} />
    </div>
  )
}
