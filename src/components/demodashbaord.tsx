import { Search, Bell, User, ArrowRight, ChevronDown } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const sampleData = [
  { name: 'Sun', total: 3000, picked: 2500, delivered: 3500, returned: 1200 },
  { name: 'Mon', total: 4200, picked: 5200, delivered: 6200, returned: 2000 },
  { name: 'Tue', total: 2100, picked: 1800, delivered: 2600, returned: 900 },
  { name: 'Wed', total: 5400, picked: 6300, delivered: 8200, returned: 3000 },
  { name: 'Thu', total: 1800, picked: 1700, delivered: 2200, returned: 1100 },
  { name: 'Fri', total: 3700, picked: 4800, delivered: 6100, returned: 2400 },
  { name: 'Sat', total: 2900, picked: 3300, delivered: 4200, returned: 1500 },
]

const currentTime = new Date().toLocaleTimeString([], {
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
})

const currentDate = new Date().toLocaleDateString([], {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

type Props = {
  setView?: (v: 'dashboard' | 'orders' | 'admin-management' | 'vendor-management' | 'rider-management' | 'finance-management' | 'operation-pickup' | 'operation-dispatch' | 'operation-oov' | 'operation-return' | 'operation-hold' | 'operation-loss' | 'cx-tickets' | 'cx-remarks') => void
  active?: 'dashboard'
}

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

export default function Dashboard({ setView, view }: Props & { view: string }) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar (Left Column) */}
      <aside className="w-[286px] bg-white border-r border-[#D1D5DB] flex flex-col h-[calc(100vh-68px)] sticky top-[68px] shrink-0 px-3 py-4 gap-1.5">
        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto">
          {/* General Links */}
          <nav className="space-y-1.5">
            <button onClick={() => setView?.('dashboard')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'dashboard' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>🧭 Dashboard</button>
            <button onClick={() => setView?.('orders')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'orders' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>📦 Order</button>
            <button onClick={() => setView?.('admin-management')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'admin-management' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>👤 Admin Management</button>
            <button onClick={() => setView?.('vendor-management')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'vendor-management' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>🏬 Vendor Management</button>
            <button onClick={() => setView?.('rider-management')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'rider-management' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>🛵 Rider Management</button>
            <button onClick={() => setView?.('finance-management')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'finance-management' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>💰 Finance Management</button>
          </nav>

          {/* Operation Section */}
          <div className="mt-1.5">
            <div className="w-[262px] h-9 flex items-center justify-between gap-2 bg-white text-[#4B5563] text-lg leading-none tracking-normal font-bold">
              <span>Operation</span>
              <ChevronDown size={24} className="text-[#4B5563]" />
            </div>

            <nav className="space-y-1.5">
              <button onClick={() => setView?.('operation-pickup')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'operation-pickup' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>Pickup</button>
              <button onClick={() => setView?.('operation-dispatch')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'operation-dispatch' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>Dispatch</button>
              <button onClick={() => setView?.('operation-oov')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'operation-oov' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>OOV</button>
              <button onClick={() => setView?.('operation-return')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'operation-return' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>Return</button>
              <button onClick={() => setView?.('operation-hold')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'operation-hold' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>Hold</button>
              <button onClick={() => setView?.('operation-loss')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'operation-loss' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>Loss and Damage</button>
            </nav>
          </div>

          {/* CX/Tickets Section */}
          <div className="mt-1.5">
            <div className="w-[262px] h-9 flex items-center justify-between gap-2 bg-white text-[#4B5563] text-lg leading-none tracking-normal font-bold">
              <span>CX/Tickets</span>
              <ChevronDown size={24} className="text-[#4B5563]" />
            </div>

            <nav className="space-y-1.5">
              <button onClick={() => setView?.('cx-tickets')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'cx-tickets' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>Tickets</button>
              <button onClick={() => setView?.('cx-remarks')} className={`w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 text-lg leading-none tracking-normal font-medium transition-colors ${view === 'cx-remarks' ? 'bg-[#FFEDD5] text-black' : 'bg-white text-black hover:bg-[#FFEDD5]'}`}>Remarks</button>
            </nav>
          </div>
        </div>

        {/* Help and Support (Bottom) */}
        <button className="w-[262px] h-12 px-4 py-3 rounded-xl flex items-center gap-2 bg-white text-black text-lg leading-none tracking-normal font-medium hover:bg-[#FFEDD5] transition-colors">
          Help and Support
        </button>
      </aside>

      {/* Main Area (Right Column) */}
      <div className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden bg-slate-50">
        {/* Top Header Bar */}

            <header className="h-[68px] border-b border-gray-200 bg-white shrink-0">
              <div className="max-w-[1137px] h-full mx-auto flex items-center justify-between px-6">

                {/* Logo */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-800 flex items-center justify-center text-white font-bold text-sm">
                    PM
                  </div>

                  <div>
                    <h1 className="text-sm font-bold text-slate-800">
                      Parcel Mover
                    </h1>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider">
                      Admin Panel
                    </p>
                  </div>
                </div>

                {/* Right Controls */}
                <div className="flex items-center gap-4">

                  {/* Search */}
                  <div className="relative w-[380px]">
                    <input
                      type="text"
                      placeholder="Search tracking id, name..."
                      className="w-full h-10 border border-gray-300 rounded-xl pl-10 pr-20 text-sm bg-slate-50 outline-none focus:border-orange-500"
                    />

                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <Search size={16} />
                    </div>

                    <button className="absolute right-1 top-1/2 -translate-y-1/2 h-8 px-4 bg-orange-800 text-white rounded-lg text-xs font-medium hover:bg-orange-700">
                      Search
                    </button>
                  </div>

                  {/* Unclosed Comment */}
                  <button className="h-10 px-4 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 flex items-center gap-2 text-sm font-medium text-orange-800">
                    Unclosed cmt
                    <ArrowRight size={14} />
                  </button>

                  {/* Bell */}
                  <button className="w-10 h-10 rounded-xl bg-orange-800 text-white flex items-center justify-center hover:bg-orange-700">
                    <Bell size={16} />
                  </button>

                  {/* User */}
                  <button className="w-10 h-10 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center hover:bg-orange-200">
                    <User size={16} />
                  </button>

                </div>
              </div>
            </header>

        {/* Scrollable Page Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-[1400px] mx-auto">
            {view === 'dashboard' && (
              <div>
                <header className="mb-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <h2 className="text-[38px] font-bold text-black-800 leading-tight">
                          {new Date().getHours() < 12
                            ? 'Good Morning'
                            : new Date().getHours() < 17
                            ? 'Good Afternoon'
                            : new Date().getHours() < 21
                            ? 'Good Evening'
                            : 'Good Night'}
                          , Admin
                        </h2>
                      </div>

                      <div className="text-left sm:text-right">
                        <div className="text-[34px] font-bold text-black leading-none">
                          {currentTime}
                        </div>

                        <div className="text-[18px] text-gray-500 mt-2">
                          {currentDate}
                        </div>
                      </div>
                    </div>

                    <p className="text-[16px] text-gray-600">
                      Operational overview for Parcel Moover across the Nepal network.
                    </p>
                  </div>
                </header>
                <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <span className="text-orange-600"></span>
                  Overview
                </h2>
                <section className="w-full max-w-[1123px] h-[133px] flex justify-between mb-12">
                      {[
                        {
                          title: 'PENDING PICKUPS',
                          value: '1788',
                          icon: '🚚',
                        },
                        {
                          title: 'PENDING RETURN',
                          value: '1788',
                          icon: '🔁',
                        },
                        {
                          title: 'IN TRANSIT',
                          value: '1788',
                          icon: '🚛',
                        },
                        {
                          title: 'PENDING DELIVERIES',
                          value: '1788',
                          icon: '📦',
                        },
                      ].map((card) => (
                        <div
                          key={card.title}
                          className="w-[265px] h-[133px] bg-white rounded-2xl border border-gray-200 shadow-sm px-6 py-5 flex flex-col justify-center hover:shadow-md transition-all"
                        >
                          <div className="flex items-center gap-2 text-gray-500 text-xs font-semibold tracking-wide mb-4">
                            <span className="text-lg">{card.icon}</span>
                            {card.title}
                          </div>

                          <div className="text-[36px] font-bold text-red-700">
                            {card.value}
                          </div>
                        </div>
                      ))}
                    </section>
                
                <section className="w-full max-w-[1123px] flex gap-4">
                 <div className="w-[734px] h-[583px] bg-white border border-gray-300 rounded-2xl p-4 flex flex-col">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-slate-900">
                          Weekly Stats
                        </h3>

                        <div className="text-sm text-gray-500">
                          20 May - 26 May, 2026
                        </div>
                      </div>

                      <div className="flex gap-4 text-xs text-gray-600 mb-4 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-orange-600"></span>
                          Total Order
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-blue-600"></span>
                          Picked Up
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-green-500"></span>
                          Delivered
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-purple-600"></span>
                          Returned
                        </div>
                      </div>

                      <div className="flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={sampleData}
                            margin={{
                              top: 10,
                              right: 10,
                              left: 0,
                              bottom: 0,
                            }}
                            barGap={2}
                          >
                            <XAxis
                              dataKey="name"
                              tick={{ fontSize: 12 }}
                            />

                            <YAxis
                              tick={{ fontSize: 12 }}
                            />

                            <Tooltip />

                            <Bar dataKey="total" fill="#EA580C" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="picked" fill="#2563EB" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="delivered" fill="#22C55E" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="returned" fill="#9333EA" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  <aside className="w-[360px] flex flex-col gap-4">
                    <div className="w-[360px] h-[272px] bg-white border border-gray-300 rounded-2xl px-4 py-3 flex flex-col gap-2">

                      <h4 className="text-sm font-bold text-orange-700 flex items-center gap-2">
                        💰 COD SETTLEMENT
                      </h4>

                      <div className="mt-2">
                        <div className="text-sm text-gray-500">
                          Total Collection
                        </div>

                        <div className="text-2xl font-bold text-slate-900">
                          Rs. 4,20,000
                        </div>
                      </div>

                      <div className="space-y-2 mt-3">

                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">
                            Remitted
                          </span>

                          <span className="font-semibold text-green-600">
                            Rs. 31,000
                          </span>
                        </div>

                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">
                            Pending
                          </span>

                          <span className="font-semibold text-red-600">
                            Rs. 3,89,000
                          </span>
                        </div>

                      </div>

                      <div className="mt-4">
                        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-3 bg-orange-600 rounded-full"
                            style={{ width: '7.38%' }}
                          />
                        </div>

                        <div className="flex justify-between mt-2 text-xs">
                          <span className="text-gray-500">
                            Settlement Progress
                          </span>

                          <span className="font-semibold text-orange-700">
                            7.38%
                          </span>
                        </div>
                      </div>

                    </div>
                    <h5 className="w-[156px] h-[28px] font-bold text-[18px] leading-[28px] text-[#C2410C]">
                      Today's Overview
                    </h5>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-gray-50 p-3 rounded text-left">
                        
                        <div className="text-xs text-gray-500">Total Orders</div>
                        <div className="text-lg font-semibold text-orange-800">322</div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded text-left">
                        <div className="text-xs text-gray-500">Delivered</div>
                        <div className="text-lg font-semibold text-orange-800">689</div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded text-left">
                        <div className="text-xs text-gray-500">In Transit</div>
                        <div className="text-lg font-semibold text-orange-800">1439</div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded text-left">
                        <div className="text-xs text-gray-500">Return</div>
                        <div className="text-lg font-semibold text-orange-800">45</div>
                      </div>
                    </div>
                  </aside>
                </section>
              </div>
            )}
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
          </div>
        </main>
      </div>
    </div>
  )
}
