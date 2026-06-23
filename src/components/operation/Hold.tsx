import { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import Pagination from '../shared/Pagination';
import searchIcon from '../../assets/MagnifyingGlass.svg';

type Props = {
  setView?: (v: any) => void;
};

const sampleHoldOrders = [
  {
    sn: 1,
    date: '17 May 2026',
    trackingId: 'TRK-9081231',
    orderType: 'Standard',
    sender: 'Ramesh Sharma',
    senderPhone: '+977 9851012345',
    receiver: 'Sita Kumari',
    receiverPhone: '+977 9803214567',
    location: 'Kathmandu Hub',
    weight: '1.5 Kg',
    cod: 'Rs. 2,500',
    age: '2 Days',
    prevStates: 'In Transit',
    updatedBy: 'Ramesh (Admin)',
    updatedTime: '18 May 2026, 04:30 PM',
    status: 'Hold',
  },
  {
    sn: 2,
    date: '16 May 2026',
    trackingId: 'TRK-9081232',
    orderType: 'Express',
    sender: 'Binod Adhikari',
    senderPhone: '+977 9841234567',
    receiver: 'Gita Thapa',
    receiverPhone: '+977 9812345678',
    location: 'Lalitpur Branch',
    weight: '0.8 Kg',
    cod: 'Rs. 0',
    age: '3 Days',
    prevStates: 'Sent for Delivery',
    updatedBy: 'Sabin (Rider)',
    updatedTime: '17 May 2026, 11:15 AM',
    status: 'Hold',
  },
  {
    sn: 3,
    date: '15 May 2026',
    trackingId: 'TRK-9081233',
    orderType: 'Standard',
    sender: 'Anil Thakur',
    senderPhone: '+977 9860123456',
    receiver: 'Hari Prasad',
    receiverPhone: '+977 9801122334',
    location: 'Pokhara Hub',
    weight: '3.2 Kg',
    cod: 'Rs. 5,400',
    age: '4 Days',
    prevStates: 'Arrived at Branch',
    updatedBy: 'Anil (Admin)',
    updatedTime: '16 May 2026, 02:00 PM',
    status: 'Hold',
  },
  {
    sn: 4,
    date: '14 May 2026',
    trackingId: 'TRK-9081234',
    orderType: 'Standard',
    sender: 'Pooja Shrestha',
    senderPhone: '+977 9849988776',
    receiver: 'Niranjan Dev',
    receiverPhone: '+977 9818765432',
    location: 'Chitwan Branch',
    weight: '2.0 Kg',
    cod: 'Rs. 1,200',
    age: '5 Days',
    prevStates: 'Pickup Completed',
    updatedBy: 'Prakash (Rider)',
    updatedTime: '15 May 2026, 09:45 AM',
    status: 'Hold',
  },
  {
    sn: 5,
    date: '13 May 2026',
    trackingId: 'TRK-9081235',
    orderType: 'Express',
    sender: 'Sandeep Lama',
    senderPhone: '+977 9808877665',
    receiver: 'Maya Devi',
    receiverPhone: '+977 9845566778',
    location: 'Bhaktapur Branch',
    weight: '1.2 Kg',
    cod: 'Rs. 3,100',
    age: '6 Days',
    prevStates: 'Arrived at Branch',
    updatedBy: 'Sandeep (Admin)',
    updatedTime: '14 May 2026, 05:10 PM',
    status: 'Hold',
  },
];

export default function Hold(_: Props) {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <div className="text-[24px] font-semibold leading-8 text-[#030712]" role="heading" aria-level={1}>
          Hold
        </div>
        <p className="text-sm text-[#6B7280] mt-0.5">
          Track and manage parcels currently placed on hold across the hub network.
        </p>
      </div>

      {/* TOOLBAR */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex-1 relative min-w-[200px]">
          <img src={searchIcon} alt="" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tracking id"
            className="w-full h-9 pl-9 pr-3 border border-[#D1D5DB] bg-white rounded-md text-sm focus:outline-none focus:border-[#C2410C]"
          />
        </div>
        <button className="h-9 px-4 border border-[#D1D5DB] bg-white text-[#374151] rounded-md text-sm font-medium hover:bg-[#F9FAFB] transition-colors inline-flex items-center gap-1.5">
          Change to Previous State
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
        <table className="min-w-[1900px] w-full">
          <thead className="bg-[#F9FAFB]">
            <tr>
              <th className="px-4 py-3 text-left">
                <input type="checkbox" className="w-4 h-4 rounded border-[#D1D5DB] accent-[#C2410C]" />
              </th>
              {[
                'SN',
                'Date',
                'Tracking ID',
                'Order Type',
                'Sender',
                'Receiver',
                'Location',
                'Weight',
                'COD',
                'Age',
                'Previous States',
                'Updated By',
                'Last Updated',
                'Status',
              ].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-[#6B7280] whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sampleHoldOrders.map((order) => (
              <tr
                key={order.sn}
                className="border-b border-[#D1D5DB] last:border-b-0 hover:bg-[#FFFAF6]"
              >
                <td className="px-4 py-3">
                  <input type="checkbox" className="w-4 h-4 rounded border-[#D1D5DB] accent-[#C2410C]" />
                </td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{order.sn}</td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{order.date}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="text-sm font-semibold text-[#C2410C] cursor-pointer hover:underline">
                    {order.trackingId}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{order.orderType}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-sm text-[#030712]">{order.sender}</div>
                  <div className="text-xs text-[#6B7280] mt-0.5">{order.senderPhone}</div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="text-sm text-[#030712]">{order.receiver}</div>
                  <div className="text-xs text-[#6B7280] mt-0.5">{order.receiverPhone}</div>
                </td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{order.location}</td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{order.weight}</td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap font-medium">{order.cod}</td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{order.age}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-[#F3F4F6] text-[#6B7280] border border-[#D1D5DB]">
                    {order.prevStates}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{order.updatedBy}</td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{order.updatedTime}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-[#FEF3C7] text-[#A16207] border border-[#FCD34D]">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <Pagination totalResults={120} />
    </div>
  );
}
