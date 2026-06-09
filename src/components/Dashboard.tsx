import { useState, type ElementType } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Bike,
  CalendarDays,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  ClipboardList,
  HelpCircle,
  Info,
  LayoutDashboard,
  MapPinned,
  Route,
  Search,
  SquareArrowOutUpRight,
  Truck,
  User,
  Users,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import Orders from './Orders'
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

type View =
  | 'dashboard'
  | 'orders'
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
  active?: 'dashboard'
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
  { title: 'PENDING PICKUPS', value: '1788', icon: Clock3, color: 'text-[#D4C51B]' },
  { title: 'PENDING  RETURN', value: '1788', icon: Truck, color: 'text-[#3F86BD]' },
  { title: 'IN TRANSIT', value: '1788', icon: Route, color: 'text-[#B84A3F]' },
  { title: 'PENDING DELIVERIES', value: '1788', icon: BadgeCheck, color: 'text-[#09B935]' },
]

const todayStats = [
  { label: 'Total Orders', value: '322' },
  { label: 'Delivered', value: '689' },
  { label: 'In Transit', value: '1439' },
  { label: 'Return', value: '45' },
]

const currentTime = '17:54 PM'
const currentDate = 'Friday 15 May'

const shellWidth = 'w-[286px] xl:w-[320px] 2xl:w-[360px]'

function NavItem({
  active,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean
  icon: ElementType
  label: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full h-12 2xl:h-[60px] px-4 2xl:px-5 rounded-lg flex items-center gap-3 text-left text-[20px] 2xl:text-[23px] leading-none font-medium tracking-normal transition-colors ${
        active ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'
      }`}
    >
      <Icon size={26} strokeWidth={active ? 2.5 : 2.25} className={`shrink-0 ${active ? 'text-[#C73B0A]' : 'text-black'}`} />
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
      className={`ml-10 h-9 w-[calc(100%-2.5rem)] rounded-lg px-3 text-left text-[17px] font-medium transition-colors ${
        active ? 'bg-[#FFEDD5] text-[#C43C0B]' : 'text-[#4B5563] hover:bg-[#FFEDD5] hover:text-black'
      }`}
    >
      <span className="block truncate">{label}</span>
    </button>
  )
}

function DashboardHome() {
  return (
    <div className="mx-auto max-w-[1488px]">
      <header className="mb-7 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <div className="text-[32px] leading-tight font-bold tracking-normal text-black">
            Good Morning, Admin!
          </div>
          <p className="mt-1 text-[22px] leading-8 text-[#4B5563]">
            Operational overview for Parcel Moover across the Nepal network.
          </p>
        </div>

        <div className="shrink-0 pt-1 text-right">
          <div className="whitespace-nowrap text-[25px] leading-8 font-bold text-[#030712]">{currentTime}</div>
          <div className="mt-1 text-[18px] leading-7 text-[#4B5563]">{currentDate}</div>
        </div>
      </header>

      <div className="mb-3 text-[32px] leading-tight font-bold tracking-normal text-black">
        Overview
      </div>

      <section className="grid grid-cols-2 gap-5 xl:grid-cols-4 2xl:gap-7">
        {overviewCards.map((card) => {
          const Icon = card.icon

          return (
            <div
              key={card.title}
              className="min-h-[164px] rounded-lg border border-[#D1D5DB] bg-white px-5 py-5"
            >
              <Icon size={28} strokeWidth={2.7} className={card.color} />
              <div className="mt-7 text-[18px] leading-6 font-medium text-[#4B5563]">
                {card.title}
              </div>
              <div className="mt-3 text-[32px] leading-none font-bold text-[#C43C0B]">
                {card.value}
              </div>
            </div>
          )
        })}
      </section>

      <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_448px]">
        <div className="min-h-[640px] rounded-lg border border-[#D1D5DB] bg-white px-5 py-5 xl:min-h-[725px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[21px] leading-7 font-bold text-[#030712]">
              Weekly Stats
              <Info size={18} className="text-[#4B5563]" />
            </div>

            <div className="flex flex-wrap items-center gap-3 xl:flex-nowrap">
              <button className="h-9 rounded-lg bg-[#C83D0B] px-4 text-[16px] font-medium text-white">
                7D
              </button>
              <button className="h-9 rounded-lg border border-[#D1D5DB] bg-white px-4 text-[16px] font-medium text-[#4B5563]">
                30D
              </button>
              <button className="h-9 whitespace-nowrap rounded-lg border border-[#D1D5DB] bg-white px-3 text-[16px] font-medium text-[#4B5563] flex items-center gap-3">
                20 May - 26 May, 2026
                <CalendarDays size={18} />
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {['All', 'Order', 'Pickup', 'Delivered', 'Returned'].map((tab) => (
              <button
                key={tab}
                className={`h-9 rounded-lg px-4 text-[15px] font-medium ${
                  tab === 'All'
                    ? 'bg-[#C83D0B] text-white'
                    : 'border border-[#D1D5DB] bg-white text-[#4B5563]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-7 text-[16px] leading-6 text-[#4B5563]">
            <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#2216C8]" />Total Order</div>
            <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#D3CC35]" />Picked Up</div>
            <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#0DBA3D]" />Delivered</div>
            <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#C25223]" />Returned</div>
          </div>

          <div className="mt-6 h-[420px] rounded-lg bg-[#E5E7EB] px-4 py-5 xl:h-[522px] xl:px-5 xl:py-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sampleData}
                margin={{ top: 34, right: 14, left: 0, bottom: 0 }}
                barGap={3}
                barCategoryGap="18%"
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
                        <text x={0} y={12} textAnchor="middle" fill="#4B5563" fontSize={11} fontWeight={700}>
                          {payload.value}
                        </text>
                        <text x={0} y={29} textAnchor="middle" fill="#4B5563" fontSize={11}>
                          {item.date}
                        </text>
                      </g>
                    )
                  }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#4B5563' }}
                  domain={[0, 10000]}
                  width={46}
                />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.22)' }} />
                <Bar dataKey="returned" fill="#D4774B" maxBarSize={21} />
                <Bar dataKey="total" fill="#5B4CD6" maxBarSize={21} />
                <Bar dataKey="delivered" fill="#43CB65" maxBarSize={21} />
                <Bar dataKey="picked" fill="#DAD660" maxBarSize={21} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <aside>
          <div className="min-h-[340px] rounded-lg border border-[#D1D5DB] bg-white px-5 py-5">
            <div className="flex items-center gap-3 text-[24px] leading-8 font-bold tracking-normal text-[#C43C0B]">
              <MapPinned size={30} />
              COD SETTLEMENT
            </div>

            <div className="mt-9 flex items-center justify-between gap-5">
              <div className="text-[21px] leading-7 font-bold text-[#030712]">Total Collection</div>
              <div className="whitespace-nowrap text-[24px] leading-8 font-bold text-[#C43C0B]">Rs. 4,200,00</div>
            </div>

            <div className="mt-8 space-y-0 text-[20px] leading-7">
              <div className="flex items-center justify-between border-b border-[#D1D5DB] pb-4">
                <div className="flex items-center gap-2 text-[#111827]">
                  <span className="h-3 w-3 rounded-full bg-[#168A4A]" />
                  Remitted
                </div>
                <div className="font-bold text-[#030712]">Rs. 31,000</div>
              </div>

              <div className="flex items-center justify-between border-b border-[#D1D5DB] py-4">
                <div className="flex items-center gap-2 text-[#111827]">
                  <span className="h-3 w-3 rounded-full bg-[#A56508]" />
                  Pending
                </div>
                <div className="font-bold text-[#030712]">Rs. 3,89,000</div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="text-[20px] leading-7 font-bold text-[#030712]">Settlement Progress</div>
              <div className="text-[20px] leading-7 font-bold text-[#C43C0B]">7.38%</div>
            </div>

            <div className="mt-3 h-4 rounded-full bg-[#D9D9D9]">
              <div className="h-4 w-[26%] rounded-l-full bg-[#C43C0B]" />
            </div>
          </div>

          <div className="mt-6">
            <div className="text-[24px] leading-8 font-bold tracking-normal text-[#C43C0B]">
              Today&apos;s Overview
            </div>

            <div className="mt-3 grid grid-cols-2 gap-5">
              {todayStats.map((stat) => (
                <div
                  key={stat.label}
                  className="h-[108px] rounded-lg border border-[#D1D5DB] bg-white px-3 py-4"
                >
                  <div className="text-[20px] leading-7 font-bold text-[#030712]">{stat.label}</div>
                  <div className="mt-4 text-[28px] leading-none font-bold text-[#C43C0B]">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  )
}

export default function Dashboard({ setView, view }: Props & { view: string }) {
  const [operationOpen, setOperationOpen] = useState(view.startsWith('operation-'))
  const [cxOpen, setCxOpen] = useState(view.startsWith('cx-'))
  const operationActive = view.startsWith('operation-')
  const cxActive = view.startsWith('cx-')

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-black">
      <header className="h-[92px] border-b border-[#D1D5DB] bg-white flex items-center overflow-hidden">
        <div className={`${shellWidth} shrink-0 px-[18px]`}>
          <div className="h-11 w-[88px] border border-black bg-white flex items-center justify-center text-[18px] font-normal text-black">
            logo
          </div>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-between gap-4 px-5 2xl:gap-6 2xl:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-3 2xl:ml-[110px] 2xl:gap-5">
            <div className="relative min-w-[180px] max-w-[432px] flex-1">
              <input
                type="text"
                placeholder="Search number, name, tracking id"
                className="h-11 w-full rounded border border-[#D1D5DB] bg-white pl-10 pr-4 text-[18px] text-[#4B5563] outline-none placeholder:text-[#6B7280] focus:border-[#C43C0B]"
              />
              <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4B5563]" />
            </div>

            <button className="hidden h-11 rounded bg-[#C43C0B] px-4 text-[18px] font-medium text-white lg:flex items-center gap-3 hover:bg-[#A83208]">
              Search
              <ArrowRight size={22} />
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-4 2xl:gap-7">
            <button className="hidden h-11 min-w-[166px] whitespace-nowrap rounded border border-[#C43C0B] bg-white px-3 text-[18px] font-medium text-[#C43C0B] xl:flex items-center gap-3 hover:bg-[#FFEDD5]">
              Unclosed cmt
              <SquareArrowOutUpRight size={17} fill="#C43C0B" />
            </button>

            <button className="hidden h-11 w-11 items-center justify-center text-[#C43C0B] hover:text-[#A83208] lg:flex">
              <Bell size={35} fill="currentColor" strokeWidth={0} />
            </button>

            <button className="h-12 w-12 rounded-full border-[5px] border-[#C43C0B] text-[#C43C0B] flex items-center justify-center hover:bg-[#FFEDD5]">
              <User size={29} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-92px)] min-h-0 overflow-hidden">
        <aside className={`${shellWidth} shrink-0 border-r border-[#D1D5DB] bg-white px-[18px] py-5 flex flex-col`}>
          <div className="flex-1 overflow-y-auto overflow-x-hidden pr-1">
            <nav className="space-y-2 2xl:space-y-3">
              <NavItem active={view === 'dashboard'} icon={LayoutDashboard} label="Dashboard" onClick={() => setView?.('dashboard')} />
              <NavItem active={view === 'orders'} icon={ClipboardList} label="Order" onClick={() => setView?.('orders')} />
              <NavItem active={view === 'admin-management'} icon={Users} label="Admin Management" onClick={() => setView?.('admin-management')} />
              <NavItem active={view === 'vendor-management'} icon={User} label="Vendor Management" onClick={() => setView?.('vendor-management')} />
              <NavItem active={view === 'rider-management'} icon={Bike} label="Rider Management" onClick={() => setView?.('rider-management')} />
              <NavItem active={view === 'finance-management'} icon={CircleDollarSign} label="Finance Management" onClick={() => setView?.('finance-management')} />
            </nav>

            <div className="mt-5 border-t border-[#D1D5DB] pt-4">
              <button
                onClick={() => setOperationOpen((open) => !open)}
                className={`h-10 w-full flex items-center justify-between text-[22px] 2xl:text-[24px] leading-none font-bold transition-colors ${
                  operationActive ? 'text-[#C43C0B]' : 'text-[#4B5563] hover:text-black'
                }`}
              >
                Operation
                <ChevronDown
                  size={29}
                  fill="currentColor"
                  className={`transition-transform ${operationOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {operationOpen && (
                <nav className="mt-2 space-y-1">
                  <SubNavItem active={view === 'operation-pickup'} label="Pickup" onClick={() => setView?.('operation-pickup')} />
                  <SubNavItem active={view === 'operation-dispatch'} label="Dispatch" onClick={() => setView?.('operation-dispatch')} />
                  <SubNavItem active={view === 'operation-oov'} label="OOV" onClick={() => setView?.('operation-oov')} />
                  <SubNavItem active={view === 'operation-return'} label="Return" onClick={() => setView?.('operation-return')} />
                  <SubNavItem active={view === 'operation-hold'} label="Hold" onClick={() => setView?.('operation-hold')} />
                  <SubNavItem active={view === 'operation-loss'} label="Loss and Damage" onClick={() => setView?.('operation-loss')} />
                </nav>
              )}
            </div>

            <div className="mt-6">
              <button
                onClick={() => setCxOpen((open) => !open)}
                className={`h-10 w-full flex items-center justify-between text-[22px] 2xl:text-[24px] leading-none font-bold transition-colors ${
                  cxActive ? 'text-[#C43C0B]' : 'text-[#4B5563] hover:text-black'
                }`}
              >
                CX/Tickets
                <ChevronDown
                  size={29}
                  fill="currentColor"
                  className={`transition-transform ${cxOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {cxOpen && (
                <nav className="mt-2 space-y-1">
                  <SubNavItem active={view === 'cx-tickets'} label="Tickets" onClick={() => setView?.('cx-tickets')} />
                  <SubNavItem active={view === 'cx-remarks'} label="Remarks" onClick={() => setView?.('cx-remarks')} />
                </nav>
              )}
            </div>
          </div>

          <button className="h-12 w-full flex items-center gap-3 text-left text-[20px] 2xl:text-[24px] leading-none font-medium text-black">
            <HelpCircle size={28} fill="black" className="text-white" />
            Help and Support
          </button>
        </aside>

        <main className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden bg-[#F3F4F6] px-5 py-6 2xl:px-6">
          {view === 'dashboard' && <DashboardHome />}
          {view === 'orders' && <Orders setView={setView} />}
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
