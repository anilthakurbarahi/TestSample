import { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import Pagination from '../shared/Pagination';
import searchIcon from '../../assets/MagnifyingGlass.svg';

type Props = {
  setView?: (v: any) => void;
};

const STATUS_TABS = [
  'Pickup Order',
  'Rider Assigned',
  'Pickup Completed',
  'Arrived',
  'Failed',
  'Cancelled',
];

const samplePickupOrders = [
  {
    sn: 1,
    orderType: 'Standard',
    serviceType: 'DTD',
    senderName: 'Abishek Thapa',
    senderPhone: '+977 9841000001',
    address: 'Lalitpur',
    pieces: 6,
    pickupRider: 'Sagar Thapa',
  },
  {
    sn: 2,
    orderType: 'Express',
    serviceType: 'DTD',
    senderName: 'Sita Dev',
    senderPhone: '+977 9801000002',
    address: 'Kathmandu',
    pieces: 3,
    pickupRider: 'Ram KC',
  },
  {
    sn: 3,
    orderType: 'Standard',
    serviceType: 'DTD',
    senderName: 'Madan Krishna',
    senderPhone: '+977 9860000003',
    address: 'Pokhara',
    pieces: 12,
    pickupRider: 'Sameer Lama',
  },
  {
    sn: 4,
    orderType: 'Express',
    serviceType: 'DTD',
    senderName: 'Kalpana Sen',
    senderPhone: '+977 9818000004',
    address: 'Chitwan',
    pieces: 8,
    pickupRider: 'Kiran Dev',
  },
  {
    sn: 5,
    orderType: 'Standard',
    serviceType: 'DTD',
    senderName: 'Nabin Thapa',
    senderPhone: '+977 9843000005',
    address: 'Bhaktapur',
    pieces: 4,
    pickupRider: 'Mandip Giri',
  },
];

export default function Pickup(_: Props) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <div className="text-[24px] font-semibold leading-8 text-[#030712]" role="heading" aria-level={1}>
          Pickup Operations
        </div>
        <p className="text-sm text-[#6B7280] mt-0.5">
          Manage and track pickup orders across the hub network.
        </p>
      </div>

      {/* STATUS TABS */}
      <div className="flex w-full overflow-hidden rounded-lg border border-[#D1D5DB] bg-white">
        {STATUS_TABS.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`flex-1 min-w-0 h-9 border-r border-[#D1D5DB] px-3 text-center text-xs font-medium last:border-r-0 transition-colors ${
              activeTab === i
                ? 'bg-[#FFEDD5] text-[#C2410C] font-semibold'
                : 'bg-white text-[#6B7280] hover:bg-[#F9FAFB]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TOOLBAR */}
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <img src={searchIcon} alt="" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" />
          <input
            type="text"
            placeholder="Search tracking id"
            className="w-full h-9 pl-9 pr-3 border border-[#D1D5DB] bg-white rounded-md text-sm focus:outline-none focus:border-[#C2410C]"
          />
        </div>
        <button className="h-9 px-4 border border-[#D1D5DB] bg-white text-[#374151] rounded-md text-sm font-medium hover:bg-[#F9FAFB] transition-colors inline-flex items-center gap-1.5">
          Bulk Action
        </button>
        <button className="h-9 px-4 border border-[#D1D5DB] bg-white text-[#374151] rounded-md text-sm font-medium hover:bg-[#F9FAFB] transition-colors inline-flex items-center gap-1.5">
          <Download size={15} />
          Download
        </button>
        <button className="h-9 px-4 border border-[#D1D5DB] bg-white text-[#374151] rounded-md text-sm font-medium hover:bg-[#F9FAFB] transition-colors inline-flex items-center gap-1.5">
          <Printer size={15} />
          Print
        </button>
      </div>

      {/* TABLE */}
      <div className="rounded-lg border border-[#D1D5DB] bg-white overflow-x-auto">
        <table className="min-w-[900px] w-full">
          <thead className="bg-[#F9FAFB]">
            <tr>
              {['SN', 'Order Type', 'Service Type', 'Sender', 'Address', 'Pieces', 'Pickup Rider', 'Action'].map(
                (h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-[#6B7280] whitespace-nowrap"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {samplePickupOrders.map((order) => (
              <tr
                key={order.sn}
                className="border-b border-[#D1D5DB] last:border-b-0 hover:bg-[#FFFAF6]"
              >
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">
                  {order.sn}
                </td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        order.orderType === 'Standard' ? 'bg-[#16A34A]' : 'bg-[#2563EB]'
                      }`}
                    />
                    {order.orderType}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">
                  {order.serviceType}
                </td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">
                  <div>{order.senderName}</div>
                  <div className="text-xs text-[#6B7280] mt-0.5">{order.senderPhone}</div>
                </td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">
                  {order.address}
                </td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">
                  {order.pieces}
                </td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">
                  {order.pickupRider}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <button className="h-8 px-3 bg-[#C2410C] text-white rounded-md text-xs font-medium hover:bg-[#9A3412] transition-colors">
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <Pagination totalResults={97} />
    </div>
  );
}
