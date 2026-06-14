import React, { useState, useEffect } from 'react';
import { 
  Shield, Users, DollarSign, BarChart2, CheckSquare, RefreshCw, XCircle, AlertCircle, FileText, Download, CheckCircle, Edit
} from 'lucide-react';
import { Booking, Provider, Pet } from '../types';
import { INITIAL_PROVIDERS, SERVICE_PACKAGES } from '../data/mockData';
import { 
  getBookings, getPets, updateBookingStatus, requestCancellation, getItems, saveItems 
} from '../lib/db';

interface AdminDashboardProps {
  onStateUpdate: () => void;
}

export default function AdminDashboard({ onStateUpdate }: AdminDashboardProps) {
  const [allBookings, setAllBookings] = useState<Booking[]>([]);
  const [allPets, setAllPets] = useState<Pet[]>([]);
  
  // Reassign Dialog State
  const [reassignBookingId, setReassignBookingId] = useState<string | null>(null);
  const [newReassignedProviderId, setNewReassignedProviderId] = useState<string>('');

  // Refund Confirmation State
  const [refundBookingId, setRefundBookingId] = useState<string | null>(null);

  // Load db tables
  const refreshAdminState = () => {
    setAllBookings(getBookings().sort((a,b) => b.createdAt.localeCompare(a.createdAt)));
    setAllPets(getPets());
  };

  useEffect(() => {
    refreshAdminState();
  }, []);

  // Compute stats
  const totalBookingsCount = allBookings.length;
  const completedBookings = allBookings.filter(b => b.status === 'Completed');
  const totalRevenue = allBookings
    .filter(b => b.status !== 'Cancelled' && b.status !== 'Refunded')
    .reduce((sum, b) => sum + b.totalAmount, 0);

  const pendingRefunds = allBookings.filter(b => b.status === 'Cancelled').length;

  // Breakdown of booking services count
  const categories: Record<string, number> = {
    'Grooming': 0,
    'Boarding': 0,
    'Pet Sitting': 0,
    'Dog Walking': 0,
    'Training': 0,
    'Vet Consultation': 0
  };
  
  allBookings.forEach(b => {
    if (categories[b.serviceType] !== undefined) {
      categories[b.serviceType]++;
    }
  });

  // Reassignment executor
  const handleReassignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reassignBookingId || !newReassignedProviderId) return;

    const bookings = getBookings();
    const idx = bookings.findIndex(b => b.id === reassignBookingId);
    if (idx > -1) {
      const oldProv = INITIAL_PROVIDERS.find(p => p.id === bookings[idx].providerId)?.name || 'Previous';
      const newProv = INITIAL_PROVIDERS.find(p => p.id === newReassignedProviderId)?.name || 'New';
      
      bookings[idx].providerId = newReassignedProviderId;
      bookings[idx].status = 'Confirmed'; // auto confirms on reassign
      
      // Update DB
      localStorage.setItem('pet_booking_bookings', JSON.stringify(bookings));

      // Trigger status log
      updateBookingStatus(
        reassignBookingId, 
        'Confirmed', 
        'admin', 
        `Administrator manually reassigned caregiver role from ${oldProv} to ${newProv}.`
      );

      setReassignBookingId(null);
      setNewReassignedProviderId('');
      refreshAdminState();
      onStateUpdate();
    }
  };

  // Direct cancel override
  const handleAdminCancel = (bookingId: string) => {
    if (window.confirm(`Are you sure you want to run Admin Override Cancellation on ${bookingId}?`)) {
      requestCancellation({
        bookingId,
        cancelledBy: 'admin',
        reason: 'Administrative override cancellation order.'
      });
      refreshAdminState();
      onStateUpdate();
    }
  };

  // Direct Refund Process
  const handleProcessRefund = (bookingId: string) => {
    updateBookingStatus(bookingId, 'Refunded', 'admin', 'Refund processed by Admin override database update.');
    refreshAdminState();
    onStateUpdate();
  };

  // Export entire database as single JSON file download
  const handleExportDataForReport = () => {
    const tableKeys = [
      'pet_booking_pets',
      'pet_booking_bookings',
      'pet_booking_services',
      'pet_booking_slots',
      'pet_booking_availability',
      'pet_booking_calendar',
      'pet_booking_history',
      'pet_booking_payments',
      'pet_booking_notes',
      'pet_booking_reschedules',
      'pet_booking_cancellations',
      'pet_booking_notifications'
    ];

    const databaseDump: Record<string, any> = {};
    tableKeys.forEach(k => {
      const item = localStorage.getItem(k);
      databaseDump[k.replace('pet_booking_', '')] = item ? JSON.parse(item) : [];
    });

    const blob = new Blob([JSON.stringify(databaseDump, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Complete-BookingEngine-Tables-Backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  return (
    <div className="space-y-8" id="admin-dashboard-root">
      {/* STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-xs font-bold block uppercase tracking-wider">Total Transactions</span>
            <strong className="text-3xl font-black text-slate-800 mt-1 block">{totalBookingsCount} Bookings</strong>
            <span className="text-[10px] text-emerald-600 font-semibold">↑ 100% Live Simulated DB</span>
          </div>
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-xs font-bold block uppercase tracking-wider">System Revenue</span>
            <strong className="text-3xl font-black text-slate-800 mt-1 block">₹{totalRevenue}</strong>
            <span className="text-[10px] text-indigo-600 font-semibold">Excludes Cancelled/Refunds</span>
          </div>
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-xs font-bold block uppercase tracking-wider">Completed Care</span>
            <strong className="text-3xl font-black text-slate-800 mt-1 block">{completedBookings.length} Visits</strong>
            <span className="text-[10px] text-slate-400 font-semibold">100% checkout rate</span>
          </div>
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <CheckSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-xs font-bold block uppercase tracking-wider text-rose-700">Pending Refunds</span>
            <strong className="text-3xl font-black text-slate-800 mt-1 block">{pendingRefunds} Issues</strong>
            <span className="text-[10px] font-semibold text-rose-500">Requires Admin validation</span>
          </div>
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center font-bold">
            !
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* REPORT ANALYTICS: CATEGORIES DISTRIBUTION */}
        <div className="lg:col-span-1 bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="font-extrabold text-slate-800 text-sm">Service Distribution Report</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Summary of absolute order volume metrics.</p>
            </div>
            <BarChart2 className="w-5 h-5 text-slate-400" />
          </div>

          <div className="space-y-4">
            {Object.entries(categories).map(([catName, val]) => {
              const maxVal = Math.max(...Object.values(categories), 1);
              const percent = Math.round((val / maxVal) * 100);
              return (
                <div key={catName} className="space-y-1.5 text-xs">
                  <div className="flex justify-between items-baseline text-slate-700">
                    <span className="font-semibold">{catName}</span>
                    <strong className="font-extrabold">{val} bookings</strong>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-slate-100 pt-4 flex gap-3">
            <button
              type="button"
              onClick={handleExportDataForReport}
              className="w-full py-2.5 bg-slate-900 text-white hover:bg-black text-[10px] font-bold rounded-xl flex items-center justify-center gap-1.5 transition shadow-md"
              id="btn-export-reports"
            >
              <Download className="w-4 h-4" /> Export Complete DB JSON
            </button>
          </div>
        </div>

        {/* COMPREHENSIVE TRANSACTION MANAGEMENT LOG */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h4 className="font-extrabold text-slate-800 text-sm">System Unified Transaction Logs</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Admin administrative authority panel. Alter caregivers or override statuses.</p>
            </div>
            <button
              onClick={refreshAdminState}
              className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 transition"
              title="Refresh database view"
            >
              <RefreshCw className="w-4 h-4 animate-spin-slow" />
            </button>
          </div>

          <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
            {allBookings.length === 0 ? (
              <p className="text-xs text-slate-400 italic text-center py-10">No bookings placed on the unified logging framework.</p>
            ) : (
              allBookings.map(b => {
                const pObj = allPets.find(p=>p.id===b.petId);
                const provObj = INITIAL_PROVIDERS.find(p=>p.id===b.providerId);
                const showRefundAction = b.status === 'Cancelled';

                return (
                  <div key={b.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 text-xs">
                    <div className="flex justify-between items-center flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <strong className="text-slate-800 font-extrabold">{b.id}</strong>
                        <span className="bg-indigo-100 text-indigo-800 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase">{b.serviceType}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          b.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                          b.status === 'Cancelled' ? 'bg-rose-100 text-rose-800' :
                          b.status === 'Refunded' ? 'bg-rose-200 text-rose-900' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {b.status}
                        </span>
                      </div>
                      <span className="text-slate-400 font-bold font-mono text-[10px]">Created: {b.createdAt.slice(0, 10)}</span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-slate-600 border-t border-dashed border-slate-150 pt-2.5">
                      <div>
                        <span className="text-slate-400 text-[10px] block">Pet Profile</span>
                        <strong className="text-slate-800">{pObj?.name || 'Pet'}</strong> ({pObj?.breed || 'Mix'})
                      </div>
                      <div>
                        <span className="text-slate-400 text-[10px] block">Registered Caregiver</span>
                        <strong className="text-slate-800">{provObj?.name || 'Caregiver'}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 text-[10px] block">Schedule Lock</span>
                        <strong className="text-slate-800">{b.date} • {b.timeSlot}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 text-[10px] block">Invoice Total</span>
                        <strong className="text-slate-900 font-black">₹{b.totalAmount}</strong>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-slate-200 justify-end">
                      {/* REASSIGN BUTTON */}
                      {(b.status === 'Pending' || b.status === 'Confirmed' || b.status === 'Awaiting Provider Acceptance' || b.status === 'Rescheduled') && (
                        <button
                          type="button"
                          onClick={() => {
                            setReassignBookingId(b.id);
                            setNewReassignedProviderId(b.providerId);
                          }}
                          className="px-3 py-1 bg-white border border-indigo-200 text-indigo-700 font-bold rounded hover:bg-indigo-50 transition"
                        >
                          Reassign Caregiver
                        </button>
                      )}

                      {/* REFUND TRIGGER ACTIONS */}
                      {showRefundAction && (
                        <button
                          type="button"
                          onClick={() => handleProcessRefund(b.id)}
                          className="px-3 py-1 bg-emerald-600 text-white font-bold rounded hover:bg-emerald-700 transition flex items-center gap-1"
                        >
                          <CheckCircle className="w-3.5 h-3.5" /> Approve Refund Payout
                        </button>
                      )}

                      {/* FORCE CANCEL OVERRIDE */}
                      {(b.status !== 'Completed' && b.status !== 'Cancelled' && b.status !== 'Refunded') && (
                        <button
                          type="button"
                          onClick={() => handleAdminCancel(b.id)}
                          className="px-3 py-1 bg-rose-50 text-rose-700 font-bold rounded hover:bg-rose-100 transition"
                        >
                          Cancel Override
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* OVERLAY REASSIGNMENT INTERACTION PANEL */}
      {reassignBookingId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl space-y-4 border border-slate-100 text-xs">
            <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <Edit className="text-indigo-600" /> Reassign Specialist
            </h4>
            <p className="text-slate-400">Force alteration of assigned caregiver logic for transaction booking: <strong className="text-slate-800">{reassignBookingId}</strong>.</p>
            
            <form onSubmit={handleReassignSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">New Caregiver *</label>
                <select
                  required
                  value={newReassignedProviderId}
                  onChange={e => setNewReassignedProviderId(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl p-3 focus:outline-indigo-500 bg-white font-medium text-slate-700"
                >
                  <option value="">Choose partner...</option>
                  {INITIAL_PROVIDERS.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.specialties.join(', ')})</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReassignBookingId(null)}
                  className="flex-1 py-2.5 bg-slate-150 text-slate-600 rounded-xl text-xs font-semibold hover:bg-slate-200 transition"
                >
                  Discard Choice
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-700 transition"
                >
                  Confirm Reassign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
