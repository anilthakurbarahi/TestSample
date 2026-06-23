import { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import Pagination from '../shared/Pagination';
import searchIcon from '../../assets/MagnifyingGlass.svg';

type Props = {
  setView?: (v: any) => void;
};

const STATUS_TABS = [
  'Arrived at Branch',
  'Ready to Deliver',
  'Sent for Delivery',
  'Delivered',
  'Failed',
  'Cancelled',
];

const sampleDispatchOrders = [
  {
    sn: 1,
    date: '17 May 2026',
    trackingId: 'TRK-8821932',
    orderType: 'Standard',
    sender: 'Abishek Thapa',
    senderPhone: '+977 9841******',
    receiver: 'Suresh KC',
    receiverPhone: '+977 9851******',
    location: 'Kathmandu',
    weight: '1 Kg',
    cod: 'Rs. 1,500',
    attempt: '1st Attempt',
    deliveryRider: 'Sagar Thapa',
    lastUpdated: '18 May 2026, 02:30 PM',
    riderStatus: 'Sent for Delivery',
  },
  {
    sn: 2,
    date: '16 May 2026',
    trackingId: 'TRK-8821933',
    orderType: 'Express',
    sender: 'Sita Dev',
    senderPhone: '+977 9801******',
    receiver: 'Ram Bahadur',
    receiverPhone: '+977 9813******',
    location: 'Lalitpur',
    weight: '2 Kg',
    cod: 'Rs. 0',
    attempt: '2nd Attempt',
    deliveryRider: 'Ram KC',
    lastUpdated: '17 May 2026, 11:00 AM',
    riderStatus: 'Arrived at Branch',
  },
  {
    sn: 3,
    date: '15 May 2026',
    trackingId: 'TRK-8821934',
    orderType: 'Standard',
    sender: 'Madan Krishna',
    senderPhone: '+977 9860******',
    receiver: 'Gopal Hari',
    receiverPhone: '+977 9845******',
    location: 'Pokhara Hub',
    weight: '1.5 Kg',
    cod: 'Rs. 3,200',
    attempt: '1st Attempt',
    deliveryRider: 'Sameer Lama',
    lastUpdated: '16 May 2026, 04:15 PM',
    riderStatus: 'Ready to Deliver',
  },
  {
    sn: 4,
    date: '14 May 2026',
    trackingId: 'TRK-8821935',
    orderType: 'Standard',
    sender: 'Kalpana Sen',
    senderPhone: '+977 9818******',
    receiver: 'Rita Shah',
    receiverPhone: '+977 9802******',
    location: 'Chitwan branch',
    weight: '0.5 Kg',
    cod: 'Rs. 800',
    attempt: '1st Attempt',
    deliveryRider: 'Kiran Dev',
    lastUpdated: '15 May 2026, 09:30 AM',
    riderStatus: 'Delivered',
  },
  {
    sn: 5,
    date: '13 May 2026',
    trackingId: 'TRK-8821936',
    orderType: 'Express',
    sender: 'Nabin Thapa',
    senderPhone: '+977 9843******',
    receiver: 'Melina Rai',
    receiverPhone: '+977 9816******',
    location: 'Pokhara Hub',
    weight: '2.5 Kg',
    cod: 'Rs. 4,500',
    attempt: '3rd Attempt',
    deliveryRider: 'Mandip Giri',
    lastUpdated: '14 May 2026, 05:00 PM',
    riderStatus: 'Failed',
  },
];

const TABLE_HEADERS = [
  '',
  'SN',
  'Date',
  'Tracking ID',
  'Order Type',
  'Sender',
  'Receiver',
  'Location',
  'Weight',
  'COD',
  'Attempt',
  'Delivery Rider',
  'Last Updated',
  'Status',
];

export default function Dispatch(_: Props) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <div className="text-[24px] font-semibold leading-8 text-[#030712]" role="heading" aria-level={1}>
          Dispatch Operations
        </div>
        <p className="text-sm text-[#6B7280] mt-0.5">
          Oversee and monitor your dispatch orders throughout the hub network.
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
          Action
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
        <table className="min-w-[1700px] w-full">
          <thead className="bg-[#F9FAFB]">
            <tr>
              <th className="px-4 py-3 text-left">
                <input type="checkbox" className="w-4 h-4 rounded border-[#D1D5DB] accent-[#C2410C]" />
              </th>
              {TABLE_HEADERS.slice(1).map((h) => (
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
            {sampleDispatchOrders.map((order) => (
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
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{order.attempt}</td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{order.deliveryRider}</td>
                <td className="px-4 py-3 text-sm text-[#030712] whitespace-nowrap">{order.lastUpdated}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-[#FFEDD5] text-[#C2410C] border border-[#FDBA74]">
                    {order.riderStatus}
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
