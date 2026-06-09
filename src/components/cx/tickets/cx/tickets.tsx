import React, { useState } from 'react';
import { 
  Search, Plus, X, MessageSquare, AlertCircle, CheckCircle2, 
  Clock, Send, ShieldAlert, Filter, ArrowUpRight, CheckSquare 
} from 'lucide-react';

export interface TicketMessage {
  id: string;
  sender: string;
  role: 'Agent' | 'Customer' | 'Rider' | 'Operations';
  content: string;
  timestamp: string;
}

export interface Ticket {
  id: string;
  trackingId: string;
  customerName: string;
  customerPhone: string;
  subject: string;
  category: 'Delayed Delivery' | 'Damaged Package' | 'Wrong Address' | 'Billing & Refund' | 'Rider Complaint' | 'Other';
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'pending' | 'resolved';
  createdAt: string;
  description: string;
  messages: TicketMessage[];
}

const initialTickets: Ticket[] = [
  {
    id: "TCK-4819",
    trackingId: "TRK-8821932",
    customerName: "Abishek Thapa",
    customerPhone: "+977 9841234567",
    subject: "Package showing delayed in Lalitpur internal transit",
    category: "Delayed Delivery",
    priority: "high",
    status: "open",
    createdAt: "May 30, 2026 10:15 AM",
    description: "The package has been stuck at Lalitpur hub for the past 24 hours. The customer is highly demanding a delivery today as it contains urgent business documents.",
    messages: [
      {
        id: "m1",
        sender: "Abishek Thapa",
        role: "Customer",
        content: "Please expedite this. I need the business papers by tonight.",
        timestamp: "May 30, 2026 10:15 AM"
      },
      {
        id: "m2",
        sender: "Sushant Thapa",
        role: "Agent",
        content: "Hi Abishek, I have flagged this ticket and raised an escalation to the Lalitpur operations team. We are checking right away.",
        timestamp: "May 30, 2026 11:30 AM"
      }
    ]
  },
  {
    id: "TCK-4820",
    trackingId: "TRK-8821933",
    customerName: "Binod Adhikari",
    customerPhone: "+977 9851098765",
    subject: "Address correction for Koteshwor delivery",
    category: "Wrong Address",
    priority: "medium",
    status: "pending",
    createdAt: "May 29, 2026 02:45 PM",
    description: "Rider reported the address was incorrect. Customer called to update the house number from 45B to 120A, near the Mahadev Temple in Koteshwor.",
    messages: [
      {
        id: "m1",
        sender: "Rider A",
        role: "Rider",
        content: "Address is extremely confusing. House number 45B does not exist on this street.",
        timestamp: "May 29, 2026 01:10 PM"
      },
      {
        id: "m2",
        sender: "Binod Adhikari",
        role: "Customer",
        content: "Yes, apologies. The correct house number is 120A, just behind the Mahadev Temple. Please let the rider know.",
        timestamp: "May 29, 2026 02:45 PM"
      }
    ]
  },
  {
    id: "TCK-4821",
    trackingId: "TRK-8821934",
    customerName: "Prerna Shrestha",
    customerPhone: "+977 9811456234",
    subject: "Refund request for double billing",
    category: "Billing & Refund",
    priority: "low",
    status: "resolved",
    createdAt: "May 28, 2026 09:00 AM",
    description: "The customer paid online via eSewa and was also charged cash by the rider during delivery. Need to initiate a cash refund of Rs. 1500.",
    messages: [
      {
        id: "m1",
        sender: "Prerna Shrestha",
        role: "Customer",
        content: "I paid Rs. 1500 through eSewa transaction ref #8821, but your rider insisted on cash and I had to pay him too. Please check.",
        timestamp: "May 28, 2026 09:00 AM"
      },
      {
        id: "m2",
        sender: "Sushant Thapa",
        role: "Agent",
        content: "We verified the eSewa double payment. The refund of Rs. 1500 has been processed successfully. It should reflect in your eSewa account in 2-3 hours.",
        timestamp: "May 28, 2026 04:15 PM"
      }
    ]
  },
  {
    id: "TCK-4822",
    trackingId: "TRK-8821935",
    customerName: "Rohan Gurung",
    customerPhone: "+977 9803125478",
    subject: "Product damaged upon arrival",
    category: "Damaged Package",
    priority: "high",
    status: "open",
    createdAt: "May 31, 2026 08:30 AM",
    description: "The customer reported that the fragile ceramic vase they ordered was cracked. Outer packaging shows visible compression damage from transit.",
    messages: [
      {
        id: "m1",
        sender: "Rohan Gurung",
        role: "Customer",
        content: "The ceramic vase is completely broken inside the package. The box looks squeezed.",
        timestamp: "May 31, 2026 08:30 AM"
      }
    ]
  }
];

export default function Tickets(_props: { setView?: (v: any) => void }) {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  
  // Filtering & Searching States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [statusTab, setStatusTab] = useState<'All' | 'open' | 'pending' | 'resolved'>('All');

  // New Ticket Form States
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    trackingId: '',
    customerName: '',
    customerPhone: '',
    subject: '',
    category: 'Delayed Delivery' as Ticket['category'],
    priority: 'medium' as Ticket['priority'],
    description: ''
  });

  // Reply State
  const [replyText, setReplyText] = useState('');
  const [internalRole, setInternalRole] = useState<'Agent' | 'Operations'>('Agent');

  // Handlers
  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.trackingId || !formData.customerName || !formData.subject || !formData.description) {
      alert("Please fill all required fields");
      return;
    }

    const newTicket: Ticket = {
      id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      trackingId: formData.trackingId,
      customerName: formData.customerName,
      customerPhone: formData.customerPhone || "+977 9800000000",
      subject: formData.subject,
      category: formData.category,
      priority: formData.priority,
      status: 'open',
      createdAt: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      description: formData.description,
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: formData.customerName,
          role: 'Customer',
          content: formData.description,
          timestamp: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
        }
      ]
    };

    setTickets([newTicket, ...tickets]);
    setShowCreateModal(false);
    // Reset form
    setFormData({
      trackingId: '',
      customerName: '',
      customerPhone: '',
      subject: '',
      category: 'Delayed Delivery',
      priority: 'medium',
      description: ''
    });
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedTicket) return;

    const newMessage: TicketMessage = {
      id: `reply-${Date.now()}`,
      sender: internalRole === 'Agent' ? 'Sushant Thapa' : 'Operations Dept',
      role: internalRole,
      content: replyText.trim(),
      timestamp: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    };

    const updatedTickets = tickets.map(t => {
      if (t.id === selectedTicket.id) {
        const updated = {
          ...t,
          messages: [...t.messages, newMessage]
        };
        // Update selected ticket in drawer
        setSelectedTicket(updated);
        return updated;
      }
      return t;
    });

    setTickets(updatedTickets);
    setReplyText('');
  };

  const handleUpdateStatus = (ticketId: string, newStatus: Ticket['status']) => {
    const updatedTickets = tickets.map(t => {
      if (t.id === ticketId) {
        const updated = { ...t, status: newStatus };
        if (selectedTicket?.id === ticketId) {
          setSelectedTicket(updated);
        }
        return updated;
      }
      return t;
    });
    setTickets(updatedTickets);
  };

  const handleUpdatePriority = (ticketId: string, newPriority: Ticket['priority']) => {
    const updatedTickets = tickets.map(t => {
      if (t.id === ticketId) {
        const updated = { ...t, priority: newPriority };
        if (selectedTicket?.id === ticketId) {
          setSelectedTicket(updated);
        }
        return updated;
      }
      return t;
    });
    setTickets(updatedTickets);
  };

  // Filtered Tickets
  const filteredTickets = tickets.filter(t => {
    const matchesSearch = 
      t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.trackingId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.subject.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesPriority = selectedPriority === 'All' || t.priority === selectedPriority;
    const matchesStatus = statusTab === 'All' || t.status === statusTab;

    return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
  });

  // KPI Calculations
  const totalOpen = tickets.filter(t => t.status === 'open').length;
  const totalPending = tickets.filter(t => t.status === 'pending').length;
  const totalResolved = tickets.filter(t => t.status === 'resolved').length;
  const highPriority = tickets.filter(t => t.priority === 'high' && t.status !== 'resolved').length;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            Support Tickets
            <span className="bg-orange-100 text-orange-800 text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">CX Dashboard</span>
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Track and resolve customer concerns, delivery exceptions, and package disputes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 bg-orange-600 hover:bg-orange-700 active:bg-orange-800 text-white rounded-xl font-semibold text-sm transition-all flex items-center gap-2 shadow-sm"
          >
            <Plus size={16} />
            Log Support Ticket
          </button>
        </div>
      </header>

      {/* KPI STATS CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Open Tickets</span>
            <div className="text-3xl font-extrabold text-slate-900 mt-1">{totalOpen}</div>
            <p className="text-xs text-rose-500 font-medium mt-1">Requires fast action</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600">
            <AlertCircle size={24} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">High Priority</span>
            <div className="text-3xl font-extrabold text-orange-600 mt-1">{highPriority}</div>
            <p className="text-xs text-orange-500 font-medium mt-1">Escalated issues</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
            <ShieldAlert size={24} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Pending Review</span>
            <div className="text-3xl font-extrabold text-slate-900 mt-1">{totalPending}</div>
            <p className="text-xs text-amber-500 font-medium mt-1">Awaiting info / rider reply</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
            <Clock size={24} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Resolved</span>
            <div className="text-3xl font-extrabold text-emerald-600 mt-1">{totalResolved}</div>
            <p className="text-xs text-emerald-600 font-medium mt-1">Closed successfully</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <CheckCircle2 size={24} />
          </div>
        </div>
      </section>

      {/* TABS & FILTERS BAR */}
      <section className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 space-y-4">
        {/* Status Tabs */}
        <div className="flex border-b border-slate-100 pb-2">
          <div className="flex gap-2">
            {(['All', 'open', 'pending', 'resolved'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${
                  statusTab === tab 
                    ? 'bg-orange-50 text-orange-700 shadow-3xs' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                {tab} {tab === 'All' ? `(${tickets.length})` : `(${tickets.filter(t => t.status === tab).length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Filter controls */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search Box */}
          <div className="md:col-span-2 relative">
            <input
              type="text"
              placeholder="Search by Ticket ID, Tracking ID, Customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-slate-200 bg-slate-55 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-orange-500 focus:bg-white transition-all shadow-3xs"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full border border-slate-200 bg-slate-55 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 transition-all font-medium text-slate-600 appearance-none shadow-3xs"
            >
              <option value="All">All Categories</option>
              <option value="Delayed Delivery">Delayed Delivery</option>
              <option value="Damaged Package">Damaged Package</option>
              <option value="Wrong Address">Wrong Address</option>
              <option value="Billing & Refund">Billing & Refund</option>
              <option value="Rider Complaint">Rider Complaint</option>
              <option value="Other">Other</option>
            </select>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <Filter size={14} />
            </div>
          </div>

          {/* Priority Filter */}
          <div className="relative">
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full border border-slate-200 bg-slate-55 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 transition-all font-medium text-slate-600 appearance-none shadow-3xs"
            >
              <option value="All">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <Filter size={14} />
            </div>
          </div>
        </div>
      </section>

      {/* TICKETS TABLE / CARDS */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">TICKET ID</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">TRACKING ID</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">CUSTOMER</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">CATEGORY</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">PRIORITY</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">STATUS</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">DATE</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-400 text-center">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTickets.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-slate-400 font-medium">
                    <MessageSquare size={48} className="mx-auto text-slate-300 mb-3" />
                    No tickets found matching your active filters.
                  </td>
                </tr>
              ) : (
                filteredTickets.map((t) => (
                  <tr 
                    key={t.id}
                    onClick={() => setSelectedTicket(t)}
                    className="hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-4 font-bold text-slate-900 text-sm whitespace-nowrap">{t.id}</td>
                    <td className="px-6 py-4 font-semibold text-orange-600 text-sm whitespace-nowrap hover:underline">{t.trackingId}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-slate-800">{t.customerName}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{t.customerPhone}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">{t.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold capitalize ${
                        t.priority === 'high' 
                          ? 'bg-rose-55 text-rose-700 border border-rose-100' 
                          : t.priority === 'medium'
                            ? 'bg-amber-55 text-amber-700 border border-amber-100'
                            : 'bg-blue-55 text-blue-700 border border-blue-100'
                      }`}>
                        {t.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold capitalize ${
                        t.status === 'open' 
                          ? 'bg-rose-100 text-rose-800' 
                          : t.status === 'pending'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          t.status === 'open' 
                            ? 'bg-rose-500' 
                            : t.status === 'pending'
                              ? 'bg-amber-500'
                              : 'bg-emerald-500'
                        }`} />
                        {t.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500 whitespace-nowrap">{t.createdAt.split(' ')[0]} {t.createdAt.split(' ')[1]}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-semibold">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTicket(t);
                        }}
                        className="text-orange-600 hover:text-orange-800 hover:underline inline-flex items-center gap-1"
                      >
                        Manage <ArrowUpRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* CREATE TICKET MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                <MessageSquare className="text-orange-600" size={20} />
                Create Support Ticket
              </h3>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleCreateTicket} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Tracking ID *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. TRK-8821932"
                    value={formData.trackingId}
                    onChange={(e) => setFormData({ ...formData, trackingId: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 focus:bg-white bg-slate-50 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Customer Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ram Prasad"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 focus:bg-white bg-slate-50 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Customer Phone</label>
                <input
                  type="text"
                  placeholder="e.g. +977 9841234567"
                  value={formData.customerPhone}
                  onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 focus:bg-white bg-slate-50 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Ticket Subject *</label>
                <input
                  type="text"
                  required
                  placeholder="Summarize the core concern"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 focus:bg-white bg-slate-50 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as Ticket['category'] })}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-orange-500 bg-slate-55 text-slate-700 font-medium transition"
                  >
                    <option value="Delayed Delivery">Delayed Delivery</option>
                    <option value="Damaged Package">Damaged Package</option>
                    <option value="Wrong Address">Wrong Address</option>
                    <option value="Billing & Refund">Billing & Refund</option>
                    <option value="Rider Complaint">Rider Complaint</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as Ticket['priority'] })}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-orange-500 bg-slate-55 text-slate-700 font-medium transition"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Detailed Description *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe the complaint in detail..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-orange-500 focus:bg-white bg-slate-50 transition resize-none"
                />
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-slate-500 hover:text-slate-800 text-sm font-semibold hover:bg-slate-100 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-sm font-semibold transition"
                >
                  Log Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DETAIL SIDE DRAWER PANEL */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Overlay background */}
          <div 
            onClick={() => setSelectedTicket(null)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-3xs transition-opacity"
          />

          {/* Drawer content box */}
          <div className="relative w-full max-w-2xl bg-white h-screen shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-250 ease-out border-l border-slate-200">
            {/* Header */}
            <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-slate-900 text-lg">{selectedTicket.id}</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    selectedTicket.status === 'open' 
                      ? 'bg-rose-100 text-rose-800' 
                      : selectedTicket.status === 'pending'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {selectedTicket.status}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-400 mt-1">Tracking ID: <span className="text-orange-600 hover:underline">{selectedTicket.trackingId}</span></div>
              </div>
              <button 
                onClick={() => setSelectedTicket(null)}
                className="p-2 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Profile card & Meta summary */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3.5">
                <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                  <div>
                    <span className="text-slate-400 block mb-0.5 uppercase tracking-wider">Client Name</span>
                    <span className="text-slate-800 text-sm">{selectedTicket.customerName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5 uppercase tracking-wider">Client Phone</span>
                    <span className="text-slate-800 text-sm">{selectedTicket.customerPhone}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5 uppercase tracking-wider">Issue Category</span>
                    <span className="text-slate-800 text-sm">{selectedTicket.category}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5 uppercase tracking-wider">Logged Date</span>
                    <span className="text-slate-800 text-sm">{selectedTicket.createdAt}</span>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Subject</span>
                  <p className="text-sm font-semibold text-slate-800 leading-snug">{selectedTicket.subject}</p>
                </div>

                <div className="border-t border-slate-200 pt-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Initial Description</span>
                  <p className="text-sm text-slate-600 leading-relaxed bg-white border border-slate-100 rounded-lg p-3 whitespace-pre-wrap">{selectedTicket.description}</p>
                </div>
              </div>

              {/* Status and Priority Modifiers */}
              <div className="grid grid-cols-2 gap-4 bg-white border border-slate-100 rounded-xl p-4 shadow-3xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Update Status</label>
                  <select
                    value={selectedTicket.status}
                    onChange={(e) => handleUpdateStatus(selectedTicket.id, e.target.value as Ticket['status'])}
                    className="w-full border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-bold text-slate-700 bg-slate-50 outline-none focus:border-orange-500 transition cursor-pointer"
                  >
                    <option value="open">🟢 Open (Active)</option>
                    <option value="pending">🟡 Pending Investigation</option>
                    <option value="resolved">✅ Resolved & Closed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Set Priority</label>
                  <select
                    value={selectedTicket.priority}
                    onChange={(e) => handleUpdatePriority(selectedTicket.id, e.target.value as Ticket['priority'])}
                    className="w-full border border-slate-200 rounded-lg px-2.5 py-2 text-xs font-bold text-slate-700 bg-slate-50 outline-none focus:border-orange-500 transition cursor-pointer"
                  >
                    <option value="low">🔵 Low Priority</option>
                    <option value="medium">🟡 Medium Priority</option>
                    <option value="high">🔴 High Priority</option>
                  </select>
                </div>
              </div>

              {/* STAGES TRACKING LOG */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ticket Processing Timeline</h4>
                <div className="grid grid-cols-4 gap-2 relative">
                  {[
                    { label: "Created", done: true, current: false },
                    { label: "Assigned", done: true, current: selectedTicket.status === 'open' },
                    { label: "Reviewing", done: selectedTicket.status === 'pending' || selectedTicket.status === 'resolved', current: selectedTicket.status === 'pending' },
                    { label: "Resolved", done: selectedTicket.status === 'resolved', current: selectedTicket.status === 'resolved' }
                  ].map((stage, i) => (
                    <div key={i} className="text-center relative">
                      <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center text-xs font-bold transition-colors ${
                        stage.current 
                          ? 'bg-orange-600 text-white shadow-xs' 
                          : stage.done 
                            ? 'bg-emerald-500 text-white' 
                            : 'bg-slate-100 text-slate-400'
                      }`}>
                        {stage.done && !stage.current ? <CheckSquare size={14} /> : i+1}
                      </div>
                      <span className={`text-[10px] font-bold block mt-1.5 ${
                        stage.current ? 'text-orange-600' : stage.done ? 'text-slate-800' : 'text-slate-400'
                      }`}>{stage.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* DISCUSSION THREAD */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare size={14} />
                  Live Discussion & Internal Comments ({selectedTicket.messages.length})
                </h4>

                <div className="border border-slate-100 rounded-xl overflow-hidden divide-y divide-slate-100">
                  <div className="bg-slate-50/50 p-4 max-h-[300px] overflow-y-auto space-y-4 flex flex-col">
                    {selectedTicket.messages.map((m) => (
                      <div 
                        key={m.id}
                        className={`flex gap-3 text-sm max-w-[85%] ${
                          m.role === 'Agent' || m.role === 'Operations'
                            ? 'self-end flex-row-reverse' 
                            : 'self-start'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-xs uppercase ${
                          m.role === 'Agent' 
                            ? 'bg-orange-100 text-orange-700' 
                            : m.role === 'Operations'
                              ? 'bg-indigo-100 text-indigo-700'
                              : m.role === 'Rider'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-slate-200 text-slate-700'
                        }`}>
                          {m.sender.substring(0, 2)}
                        </div>

                        <div>
                          <div className={`flex items-center gap-2 mb-0.5 ${
                            m.role === 'Agent' || m.role === 'Operations' ? 'justify-end' : ''
                          }`}>
                            <span className="font-semibold text-slate-800 text-xs">{m.sender}</span>
                            <span className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">{m.role}</span>
                          </div>
                          <div className={`p-3 rounded-xl leading-relaxed text-sm ${
                            m.role === 'Agent' || m.role === 'Operations'
                              ? 'bg-orange-600 text-white rounded-tr-none'
                              : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none'
                          }`}>
                            {m.content}
                          </div>
                          <span className={`block text-[9px] text-slate-400 mt-1 ${
                            m.role === 'Agent' || m.role === 'Operations' ? 'text-right' : ''
                          }`}>{m.timestamp}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* REPLY INPUT */}
                  <form onSubmit={handleSendReply} className="p-3 bg-white space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-500">Post update reply as:</span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setInternalRole('Agent')}
                          className={`px-2 py-1 rounded font-bold uppercase tracking-wider transition ${
                            internalRole === 'Agent'
                              ? 'bg-orange-100 text-orange-700'
                              : 'text-slate-400 hover:bg-slate-50'
                          }`}
                        >
                          CX Agent
                        </button>
                        <button
                          type="button"
                          onClick={() => setInternalRole('Operations')}
                          className={`px-2 py-1 rounded font-bold uppercase tracking-wider transition ${
                            internalRole === 'Operations'
                              ? 'bg-indigo-100 text-indigo-700'
                              : 'text-slate-400 hover:bg-slate-50'
                          }`}
                        >
                          Operations Dept
                        </button>
                      </div>
                    </div>

                    <div className="relative">
                      <input
                        type="text"
                        placeholder={`Write reply as ${internalRole}...`}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl pl-4 pr-12 py-2.5 text-sm outline-none focus:border-orange-500 focus:bg-white transition"
                      />
                      <button
                        type="submit"
                        disabled={!replyText.trim()}
                        className={`absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                          replyText.trim() 
                            ? 'bg-orange-600 hover:bg-orange-700 text-white cursor-pointer' 
                            : 'bg-slate-100 text-slate-300'
                        }`}
                      >
                        <Send size={14} />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
