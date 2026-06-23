import { useEffect, useState, type ElementType } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import Orders from './Orders'
import NewOrder from './NewOrder'
import AdminManagement from './AdminManagement'
import VendorManagement from './VendorManagement'
import RiderManagement from './RiderManagement'
import FinanceManagement from './FinanceManagement'
import Pickup from './operation/Pickup'
import Dispatch from './operation/Dispatch'
import OOV from './operation/OOV'
import ReturnPage from './operation/Return'
import Hold from './operation/Hold'
import LossAndDamage from './operation/LossAndDamage'
import Tickets from './cx/tickets/cx/tickets'
import Remarks from './cx/tickets/cx/Remarks'

const searchIcon = new URL('../assets/MagnifyingGlass.svg', import.meta.url).href
const bellIcon = new URL('../assets/Bell.svg', import.meta.url).href
const userCircleIcon = new URL('../assets/UserCircle.svg', import.meta.url).href
const dashboardIcon = new URL('../assets/material-symbols_dashboard.svg', import.meta.url).href
const orderIcon = new URL('../assets/lets-icons_order-fill.svg', import.meta.url).href
const adminIcon = new URL('../assets/ri_admin-fill.svg', import.meta.url).href
const vendorIcon = new URL('../assets/mdi_user.svg', import.meta.url).href
const riderIcon = new URL('../assets/ri_motorbike-fill.svg', import.meta.url).href
const helpIcon = new URL('../assets/material-symbols_help.svg', import.meta.url).href
const infoIcon = new URL('../assets/material-symbols_info-outline-rounded.svg', import.meta.url).href
const calendarIcon = new URL('../assets/uil_calender.svg', import.meta.url).href
const transferIcon = new URL('../assets/icon-park-outline_transfer.svg', import.meta.url).href
const pickupIcon = new URL('../assets/mingcute_time-fill.svg', import.meta.url).href
const deliveryIcon = new URL('../assets/iconamoon_delivery-fill.svg', import.meta.url).href
const verifyIcon = new URL('../assets/bitcoin-icons_verify-filled.svg', import.meta.url).href
const suffixIcon = new URL('../assets/Suffix Icon.svg', import.meta.url).href
const maskGroupIcon = new URL('../assets/Mask group.svg', import.meta.url).href
const codIcon = new URL('../assets/mdi_cash-on-delivery.svg', import.meta.url).href
const caretDownIcon = new URL('../assets/tabler_caret-down-filled.svg', import.meta.url).href


type View =
  | 'dashboard'
  | 'orders'
  | 'new-order'
  | 'admin-management'
  | 'vendor-management'
  | 'rider-management'
  | 'finance-management'
  | 'operation-pickup'
  | 'operation-dispatch'
  | 'operation-oov'
  | 'operation-return'
  | 'operation-hold'
  | 'operation-loss'
  | 'cx-tickets'
  | 'cx-remarks'

type Props = {
  setView?: (v: View) => void
  view: View
}

const sampleData = [
  { name: 'SUN', date: '02-04', total: 3200, picked: 2200, delivered: 3800, returned: 2500 },
  { name: 'Mon', date: '02-05', total: 5300, picked: 2550, delivered: 6500, returned: 3950 },
  { name: 'Tue', date: '02-06', total: 2700, picked: 1450, delivered: 4150, returned: 2050 },
  { name: 'Wed', date: '02-07', total: 7150, picked: 3650, delivered: 8650, returned: 5350 },
  { name: 'Thu', date: '02-08', total: 2300, picked: 1250, delivered: 2700, returned: 1750 },
  { name: 'Fri', date: '02-09', total: 4950, picked: 3350, delivered: 6100, returned: 3700 },
  { name: 'Sat', date: '02-10', total: 3550, picked: 2550, delivered: 4450, returned: 2600 },
]

const overviewCards = [
  { title: 'PENDING PICKUPS',    value: '1788', iconSrc: pickupIcon,   bg: 'bg-amber-100'   },
  { title: 'PENDING RETURN',     value: '1788', iconSrc: deliveryIcon,  bg: 'bg-sky-100'     },
  { title: 'IN TRANSIT',         value: '1788', iconSrc: transferIcon,  bg: 'bg-orange-100'  },
  { title: 'PENDING DELIVERIES', value: '1788', iconSrc: verifyIcon,    bg: 'bg-emerald-100' },
]

const todayStats = [
  { label: 'Total Orders', value: '322' },
  { label: 'Delivered', value: '689' },
  { label: 'In Transit', value: '1439' },
  { label: 'Return', value: '45' },
]

function getDashboardGreeting(hour: number) {
  if (hour >= 17) return 'Good Evening'
  if (hour >= 12) return 'Good Afternoon'
  return 'Good Morning'
}

function getCurrentDashboardClock() {
  const now = new Date()
  const time = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
  const date = now
    .toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
    })
    .replace(',', '')
  const greeting = getDashboardGreeting(now.getHours())

  return { time, date, greeting }
}

const shellWidth = 'w-[286px]'

function NavItem({
  active,
  icon: Icon,
  iconSrc,
  label,
  onClick,
}: {
  active: boolean
  icon?: ElementType
  iconSrc?: string
  label: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full px-3 py-2.5 rounded-lg flex items-center gap-2.5 text-left text-sm font-medium tracking-normal transition-all relative ${
        active
          ? 'bg-[#FFEDD5] text-[#C2410C] before:absolute before:left-0 before:top-1 before:bottom-1 before:w-0.5 before:bg-[#C2410C] before:rounded-full'
          : 'text-[#374151] hover:bg-[#FFF7ED] hover:text-[#C2410C]'
      }`}
    >
      {iconSrc ? (
        <img src={iconSrc} alt={`${label} icon`} className={`shrink-0 h-4.5 w-4.5 ${active ? 'opacity-100' : 'opacity-70'}`} />
      ) : Icon ? (
        <Icon size={18} strokeWidth={active ? 2.5 : 2} className={`shrink-0 ${active ? 'text-[#C2410C]' : 'text-[#6B7280]'}`} />
      ) : null}
      <span className="min-w-0 truncate">{label}</span>
    </button>
  )
}

function SubNavItem({
  active,
  label,
  onClick,
}: {
  active: boolean
  label: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`ml-7 h-8 w-[calc(100%-1.75rem)] rounded-md px-3 text-left text-sm font-medium transition-all flex items-center gap-2 ${
        active
          ? 'bg-[#FFEDD5] text-[#C2410C]'
          : 'text-[#6B7280] hover:bg-[#FFF7ED] hover:text-[#374151]'
      }`}
    >
      <span className={`w-1 h-1 rounded-full shrink-0 ${active ? 'bg-[#C2410C]' : 'bg-[#D1D5DB]'}`} />
      <span className="block truncate">{label}</span>
    </button>
  )
}

function DashboardHome() {
  const [clock, setClock] = useState(getCurrentDashboardClock())
  const [chartTab, setChartTab] = useState<'7D' | '30D'>('7D')

  useEffect(() => {
    const interval = setInterval(() => {
      setClock(getCurrentDashboardClock())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full h-full flex flex-col gap-2.5">

      {/* ── Greeting + Clock ── */}
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[24px] font-bold leading-8 text-[#030712] font-['Inter']" role="heading" aria-level={1}>
            {clock.greeting}
          </div>
          <p className="text-sm text-[#6B7280] mt-0.5">
            Operational overview for Parcel Moover across the Nepal network.
          </p>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xl font-bold text-[#030712]">{clock.time}</span>
          <span className="text-sm text-[#6B7280]">{clock.date}</span>
        </div>
      </div>

      {/* ── Overview heading + 4 Stat Cards ── */}
      <div>
        <div className="mb-2 text-[18px] font-bold leading-7 text-[#030712]" role="heading" aria-level={2}>
          Overview
        </div>
        <section className="grid grid-cols-4 gap-3">
          {overviewCards.map((card) => (
            <div
              key={card.title}
              className="rounded-lg border border-[#D1D5DB] bg-white p-3 flex flex-col gap-1.5"
            >
              <div className="h-9 w-9 shrink-0 flex items-center justify-center">
                <img src={card.iconSrc} alt={card.title} className="h-5 w-5 object-contain" />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-[#6B7280]">{card.title}</p>
              <p className="text-2xl font-bold text-[#C2410C] leading-none">{card.value}</p>
            </div>
          ))}
        </section>
      </div>

      {/* ── Main 2-col layout ── */}
      <section className="grid grid-cols-[1fr_280px] gap-3 flex-1 min-h-0 overflow-hidden">

        {/* LEFT: Weekly Stats */}
        <div className="rounded-lg border border-[#D1D5DB] bg-white p-3 flex flex-col gap-2 overflow-hidden">

          {/* Chart header */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-base font-semibold text-[#030712]">Weekly Stats</span>
              <img src={infoIcon} alt="Info" className="h-4 w-4 opacity-50" />
            </div>
            <div className="flex items-center gap-2">
              <div className="flex rounded-md border border-[#D1D5DB] overflow-hidden">
                {(['7D', '30D'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setChartTab(t)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                      chartTab === t
                        ? 'bg-[#C2410C] text-white'
                        : 'bg-white text-[#6B7280] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <button className="h-7 px-2.5 rounded-md border border-[#D1D5DB] bg-white text-xs text-[#6B7280] flex items-center gap-1.5 hover:bg-[#F9FAFB]">
                <img src={calendarIcon} alt="" className="h-3.5 w-3.5" />
                20 May – 26 May, 2026
              </button>
            </div>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Order', 'Pickup', 'Delivered', 'Returned'] as const).map((tab, i) => (
              <button
                key={tab}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                  i === 0
                    ? 'bg-[#C2410C] border-[#C2410C] text-white'
                    : 'bg-white border-[#D1D5DB] text-[#6B7280] hover:border-[#C2410C] hover:text-[#C2410C]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4">
            {[
              { color: '#1E0CC2', label: 'Total Order' },
              { color: '#D0C82E', label: 'Picked Up' },
              { color: '#15803D', label: 'Delivered' },
              { color: '#C2410C', label: 'Returned' },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
                <span className="text-xs text-[#6B7280]">{label}</span>
              </div>
            ))}
          </div>

          {/* Bar chart – fills remaining height */}
          <div className="flex-1 min-h-0 rounded-lg bg-[#F3F4F6] px-2 py-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sampleData}
                margin={{ top: 16, right: 8, left: 0, bottom: 0 }}
                barGap={2}
                barCategoryGap="28%"
              >
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  tick={({ x, y, payload }) => {
                    const item = sampleData[payload.index]
                    return (
                      <g transform={`translate(${x},${y})`}>
                        <text x={0} y={10} textAnchor="middle" fill="#6B7280" fontSize={8} fontWeight={700}>
                          {payload.value}
                        </text>
                        <text x={0} y={21} textAnchor="middle" fill="#9CA3AF" fontSize={7}>
                          {item.date}
                        </text>
                      </g>
                    )
                  }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 8, fill: '#9CA3AF' }}
                  domain={[0, 9000]}
                  ticks={[0, 3000, 6000, 9000]}
                  width={32}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(0,0,0,0.04)' }}
                  contentStyle={{ fontSize: 11, borderRadius: 8, border: '1px solid #E5E7EB' }}
                />
                <Bar dataKey="total"     name="Total Order" fill="#1E0CC2" opacity={0.8} maxBarSize={14} radius={[2,2,0,0]} />
                <Bar dataKey="picked"    name="Picked Up"   fill="#D0C82E" opacity={0.8} maxBarSize={14} radius={[2,2,0,0]} />
                <Bar dataKey="delivered" name="Delivered"   fill="#15803D" opacity={0.8} maxBarSize={14} radius={[2,2,0,0]} />
                <Bar dataKey="returned"  name="Returned"    fill="#C2410C" opacity={0.8} maxBarSize={14} radius={[2,2,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* RIGHT column */}
        <div className="flex flex-col gap-3 overflow-hidden">

          {/* COD Settlement */}
          <div className="rounded-lg border border-[#D1D5DB] bg-white p-3 flex flex-col gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md bg-[#FFEDD5] flex items-center justify-center shrink-0">
                <img src={codIcon} alt="" className="h-5 w-5 object-contain" />
              </div>
              <span className="text-sm font-bold text-[#C2410C] uppercase tracking-wide">COD Settlement</span>
            </div>

            <div className="flex justify-between items-center pb-2 border-b border-[#D1D5DB]">
              <span className="text-sm font-semibold text-[#030712]">Total  Collection</span>
              <span className="text-sm font-bold text-[#C2410C]">Rs. 4,200,00</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-[#D1D5DB]">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                <span className="text-sm text-[#030712]">Remitted</span>
              </div>
              <span className="text-sm font-semibold text-[#030712]">Rs. 31,000</span>
            </div>

            <div className="flex justify-between items-center py-1.5 border-b border-[#D1D5DB]">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#A16207]" />
                <span className="text-sm text-[#030712]">Pending</span>
              </div>
              <span className="text-sm font-semibold text-[#030712]">Rs. 3,89,000</span>
            </div>

            <div className="flex flex-col gap-1.5 pt-0.5">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-[#030712]">Settlement Progress</span>
                <span className="text-sm font-bold text-[#C2410C]">7.38%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#E5E7EB] overflow-hidden">
                <div className="h-2.5 rounded-full bg-[#C2410C]" style={{ width: '7.38%' }} />
              </div>
            </div>
          </div>

          {/* Today's Overview */}
          <div className="flex flex-col gap-2 shrink-0">
            <span className="text-base font-bold text-[#C2410C]">Today's Overview</span>
            <div className="grid grid-cols-2 gap-2">
              {todayStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-[#D1D5DB] bg-white px-3 py-2.5 flex flex-col gap-1"
                >
                  <span className="text-xs font-semibold text-[#6B7280] leading-tight">{stat.label}</span>
                  <span className="text-2xl font-bold text-[#C2410C]">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}


export default function Dashboard({ setView, view }: Props) {
  const [operationOpen, setOperationOpen] = useState(view.startsWith('operation-'))
  const [cxOpen, setCxOpen] = useState(view.startsWith('cx-'))
  const operationActive = view.startsWith('operation-')
  const cxActive = view.startsWith('cx-')

  return (
    <div className="w-screen h-screen bg-[#F3F4F6] text-black overflow-hidden flex flex-col">
      {/* ── Top Header ── */}
      <header className="w-full h-[68px] px-3 bg-white border-b border-[#D1D5DB] flex items-center gap-4 shrink-0">
        {/* Logo */}
        <div className="flex h-9 w-[71px] shrink-0 items-center justify-center overflow-hidden border border-black bg-white">
          <span className="text-[14px] font-normal leading-5 text-black">logo</span>
        </div>

        {/* Search box + button – flex-centered in remaining space */}
        <div className="flex flex-1 items-center justify-center gap-2">
          <div className="h-9 w-full max-w-[360px] px-3 bg-[#F9FAFB] rounded-md border border-[#D1D5DB] flex items-center gap-2.5 focus-within:border-[#C2410C] focus-within:bg-white transition-colors">
            <img src={searchIcon} alt="search" className="h-4 w-4 shrink-0 opacity-50" />
            <input
              type="text"
              placeholder="Search number, name, tracking id"
              className="flex-1 bg-transparent text-sm text-[#374151] placeholder:text-[#9CA3AF] outline-none"
            />
          </div>
          <button className="h-9 px-4 bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.98] rounded-md flex items-center gap-2 text-white text-sm font-medium shrink-0 transition-all">
            <img src={searchIcon} alt="" className="h-3.5 w-3.5 invert" />
            Search
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button className="h-9 px-3 bg-white rounded-md border border-[#C2410C] flex items-center gap-1.5 text-[#C2410C] text-sm font-medium hover:bg-[#FFF7ED] transition-colors shrink-0">
            Unclosed cmt
            <img src={suffixIcon} alt="" className="h-3 w-3" />
          </button>
          <button className="w-9 h-9 rounded-md border border-[#D1D5DB] bg-white flex items-center justify-center text-[#6B7280] hover:bg-[#F3F4F6] transition-colors">
            <img src={bellIcon} alt="Notifications" className="h-5 w-5" />
          </button>
          <div className="w-9 h-9 bg-[#C2410C] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#9A3412] transition-colors">
            <img src={userCircleIcon} alt="Profile" className="h-6 w-6 rounded-full" />
          </div>
        </div>
      </header>

      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* ── Sidebar ── */}
        <aside className={`${shellWidth} shrink-0 border-r border-[#D1D5DB] bg-white flex flex-col overflow-y-auto`}>
          {/* Main Nav */}
          <div className="flex-1 px-3 py-3 flex flex-col gap-0.5">
            <nav className="flex flex-col gap-0.5">
              <NavItem active={view === 'dashboard'} iconSrc={dashboardIcon} label="Dashboard" onClick={() => setView?.('dashboard')} />
              <NavItem active={view === 'orders'} iconSrc={orderIcon} label="Order" onClick={() => setView?.('orders')} />

              <NavItem active={view === 'admin-management'} iconSrc={adminIcon} label="Admin Management" onClick={() => setView?.('admin-management')} />
              <NavItem active={view === 'vendor-management'} iconSrc={vendorIcon} label="Vendor Management" onClick={() => setView?.('vendor-management')} />
              <NavItem active={view === 'rider-management'} iconSrc={riderIcon} label="Rider Management" onClick={() => setView?.('rider-management')} />
              <NavItem active={view === 'finance-management'} iconSrc={maskGroupIcon} label="Finance Management" onClick={() => setView?.('finance-management')} />
            </nav>

            {/* Operation section */}
            <div className="mt-3">
              <div className="px-3 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Operations</span>
              </div>
              <button
                onClick={() => setOperationOpen((open) => !open)}
                className={`w-full px-3 py-2 rounded-lg flex items-center justify-between text-sm font-semibold transition-all ${
                  operationActive ? 'text-[#C2410C]' : 'text-[#374151] hover:bg-[#F9FAFB]'
                }`}
              >
                <span>Operation</span>
                <img
                  src={caretDownIcon}
                  alt=""
                  className={`h-4 w-4 opacity-60 transition-transform ${operationOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {operationOpen && (
                <nav className="mt-0.5 flex flex-col gap-0.5">
                  <SubNavItem active={view === 'operation-pickup'} label="Pickup" onClick={() => setView?.('operation-pickup')} />
                  <SubNavItem active={view === 'operation-dispatch'} label="Dispatch" onClick={() => setView?.('operation-dispatch')} />
                  <SubNavItem active={view === 'operation-oov'} label="OOV" onClick={() => setView?.('operation-oov')} />
                  <SubNavItem active={view === 'operation-return'} label="Return" onClick={() => setView?.('operation-return')} />
                  <SubNavItem active={view === 'operation-hold'} label="Hold" onClick={() => setView?.('operation-hold')} />
                  <SubNavItem active={view === 'operation-loss'} label="Loss and Damage" onClick={() => setView?.('operation-loss')} />
                </nav>
              )}
            </div>

            {/* CX/Tickets section */}
            <div className="mt-3">
              <div className="px-3 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Customer Support</span>
              </div>
              <button
                onClick={() => setCxOpen((open) => !open)}
                className={`w-full px-3 py-2 rounded-lg flex items-center justify-between text-sm font-semibold transition-all ${
                  cxActive ? 'text-[#C2410C]' : 'text-[#374151] hover:bg-[#F9FAFB]'
                }`}
              >
                <span>CX / Tickets</span>
                <img
                  src={caretDownIcon}
                  alt=""
                  className={`h-4 w-4 opacity-60 transition-transform ${cxOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {cxOpen && (
                <nav className="mt-0.5 flex flex-col gap-0.5">
                  <SubNavItem active={view === 'cx-tickets'} label="Tickets" onClick={() => setView?.('cx-tickets')} />
                  <SubNavItem active={view === 'cx-remarks'} label="Remarks" onClick={() => setView?.('cx-remarks')} />
                </nav>
              )}
            </div>
          </div>

          {/* Sidebar Footer */}
          <div className="border-t border-[#D1D5DB] px-3 py-3">
            <button className="w-full px-3 py-2.5 rounded-lg flex items-center gap-2.5 text-sm font-medium text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#374151] transition-all">
              <img src={helpIcon} alt="Help" className="h-4 w-4 opacity-60" />
              Help and Support
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden bg-[#F3F4F6] px-3 py-4 flex flex-col">
          {view === 'dashboard' && <div className="flex-1 min-h-0 h-full"><DashboardHome /></div>}
          {view === 'orders' && <Orders setView={setView} />}
          {view === 'new-order' && <NewOrder setView={setView} />}
          {view === 'admin-management' && <AdminManagement setView={setView} />}
          {view === 'vendor-management' && <VendorManagement setView={setView} />}
          {view === 'rider-management' && <RiderManagement setView={setView} />}
          {view === 'finance-management' && <FinanceManagement setView={setView} />}
          {view === 'operation-pickup' && <Pickup setView={setView} />}
          {view === 'operation-dispatch' && <Dispatch setView={setView} />}
          {view === 'operation-oov' && <OOV setView={setView} />}
          {view === 'operation-return' && <ReturnPage setView={setView} />}
          {view === 'operation-hold' && <Hold setView={setView} />}
          {view === 'operation-loss' && <LossAndDamage setView={setView} />}
          {view === 'cx-tickets' && <Tickets setView={setView} />}
          {view === 'cx-remarks' && <Remarks setView={setView} />}
        </main>
      </div>
    </div>
  )
}
