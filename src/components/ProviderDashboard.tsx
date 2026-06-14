import React, { useState, useEffect } from 'react';
import { 
  Calendar, Clock, Check, RefreshCw, Star, MapPin, ToggleLeft, ToggleRight, XCircle, ChevronRight, Plus, Trash
} from 'lucide-react';
import { 
  Booking, Provider, ProviderCalendar, ProviderAvailability 
} from '../types';
import { INITIAL_PROVIDERS, TIME_SLOTS } from '../data/mockData';
import { 
  getBookings, getProviderCalendar, saveProviderCalendarBlock, deleteProviderCalendarBlock, 
  updateBookingStatus, getPets, getItems, saveItems 
} from '../lib/db';

interface ProviderDashboardProps {
  onStateUpdate: () => void;
}

export default function ProviderDashboard({ onStateUpdate }: ProviderDashboardProps) {
  // Current active provider persona switcher
  const [selectedProviderId, setSelectedProviderId] = useState<string>('prov-1');

  // DB States
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [calendarBlocks, setCalendarBlocks] = useState<ProviderCalendar[]>([]);
  const [autoAccept, setAutoAccept] = useState<boolean>(false);

  // New Block forms
  const [blockDate, setBlockDate] = useState<string>('');
  const [blockType, setBlockType] = useState<'holiday' | 'leave'>('leave');
  const [blockNotes, setBlockNotes] = useState<string>('');

  const activeProvider = INITIAL_PROVIDERS.find(p => p.id === selectedProviderId);

  const refreshLocalState = () => {
    // Load bookings sorted by date
    setBookings(
      getBookings()
        .filter(b => b.providerId === selectedProviderId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    );
    setCalendarBlocks(getProviderCalendar(selectedProviderId));

    // Load auto accept state from localStorage
    const storedAuto = localStorage.getItem(`auto_accept_${selectedProviderId}`);
    setAutoAccept(storedAuto === 'true');
  };

  useEffect(() => {
    refreshLocalState();
  }, [selectedProviderId]);

  const handleToggleAutoAccept = () => {
    const nextVal = !autoAccept;
    setAutoAccept(nextVal);
    localStorage.setItem(`auto_accept_${selectedProviderId}`, String(nextVal));
    onStateUpdate();
  };

  const handleCreateBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockDate) return;

    saveProviderCalendarBlock({
      id: `block-${Date.now()}`,
      providerId: selectedProviderId,
      date: blockDate,
      isBlocked: true,
      isHoliday: blockType === 'holiday',
      notes: blockNotes || (blockType === 'holiday' ? 'Holiday Break' : 'Family Leave')
    });

    setBlockDate('');
    setBlockNotes('');
    refreshLocalState();
    onStateUpdate();
  };

  const handleDeleteBlock = (id: string) => {
    deleteProviderCalendarBlock(id);
    refreshLocalState();
    onStateUpdate();
  };

  // Filtered lists
  const pendingRequests = bookings.filter(b => b.status === 'Pending' || b.status === 'Awaiting Provider Acceptance');
  const activeJobs = bookings.filter(b => b.status === 'Confirmed' || b.status === 'In Progress' || b.status === 'Rescheduled');
  const historicalJobs = bookings.filter(b => b.status === 'Completed' || b.status === 'Cancelled' || b.status === 'Refunded');

  const pets = getPets();

  const handleAcceptBooking = (id: string) => {
    updateBookingStatus(id, 'Confirmed', 'provider', 'Provider accepted this appointment request.');
    refreshLocalState();
    onStateUpdate();
  };

  const handleStartService = (id: string) => {
    updateBookingStatus(id, 'In Progress', 'provider', 'Provider checked in at pet address. Service is ongoing.');
    refreshLocalState();
    onStateUpdate();
  };

  const handleCompleteService = (id: string) => {
    updateBookingStatus(id, 'Completed', 'provider', 'Service completed. Caregiver sanitized instruments & checked out.');
    refreshLocalState();
    onStateUpdate();
  };

  return (
    <div className="space-y-8" id="provider-dashboard-root">
      {/* SELECTION PERSONA BAR */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="font-bold text-slate-800 text-sm">Select Active Caregiver Persona:</h3>
          <p className="text-[11px] text-slate-400 mt-1">Switching allows testing availability schedules on individual calendar blocks.</p>
        </div>
        <select
          value={selectedProviderId}
          onChange={e => setSelectedProviderId(e.target.value)}
          className="text-xs font-bold text-indigo-700 bg-indigo-50/50 border border-indigo-100 p-2.5 rounded-lg focus:outline-indigo-500"
          id="provider-persona-picker"
        >
          {INITIAL_PROVIDERS.map(p => (
            <option key={p.id} value={p.id}>{p.name} ({p.specialties.join(', ')})</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* PROVIDER DETAILS & SETTINGS PANEL */}
        <div className="lg:col-span-1 space-y-6">
          {activeProvider && (
            <div className="bg-indigo-900 text-white rounded-3xl p-6 shadow-md relative overflow-hidden">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center font-extrabold text-2xl ${activeProvider.photoUrl}`}>
                  {activeProvider.name.split(' ').map(n=>n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-black text-sm">{activeProvider.name}</h4>
                  <p className="text-[11px] text-indigo-200 mt-0.5">Rating: <strong>{activeProvider.rating} ★</strong> ({activeProvider.reviewsCount} reviews)</p>
                  <p className="text-[10px] text-indigo-300 mt-0.5">{activeProvider.experienceYears} Years Certified Specialist</p>
                </div>
              </div>

              <div className="border-t border-indigo-500/30 my-4 pt-4 text-xs text-indigo-100 italic">
                "{activeProvider.bio}"
              </div>

              <div className="bg-indigo-950/40 p-4 rounded-xl space-y-3 mt-4 border border-white/5">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[11px] font-bold block">Auto-Accept Bookings</span>
                    <span className="text-[9px] text-indigo-300">Skips approval steps and auto confirms</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={handleToggleAutoAccept}
                    className="text-indigo-200 hover:text-white transition"
                  >
                    {autoAccept ? (
                      <ToggleRight className="w-9 h-9 text-emerald-400" />
                    ) : (
                      <ToggleLeft className="w-9 h-9 text-slate-400" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* CALENDAR BLOCK & HOLIDAY MANAGEMENT */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Provider Block Calendar Rules</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Add holidays or personal leave days. The client booking engine locks these out.</p>
            </div>

            <form onSubmit={handleCreateBlock} className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-150 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1">CHOOSE DATE</label>
                <input
                  type="date"
                  required
                  value={blockDate}
                  onChange={e => setBlockDate(e.target.value)}
                  className="w-full p-2 bg-white border border-slate-200 rounded focus:outline-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setBlockType('leave')}
                  className={`p-2 rounded text-[10px] font-bold text-center border transition ${
                    blockType === 'leave' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  Family Leave
                </button>
                <button
                  type="button"
                  onClick={() => setBlockType('holiday')}
                  className={`p-2 rounded text-[10px] font-bold text-center border transition ${
                    blockType === 'holiday' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  Mark Holiday
                </button>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1 font-medium">BLOCK NOTES / LABEL</label>
                <input
                  type="text"
                  value={blockNotes}
                  onChange={e => setBlockNotes(e.target.value)}
                  placeholder="e.g. Dentists course, rest block"
                  className="w-full p-2 bg-white border border-slate-200 rounded focus:outline-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded uppercase tracking-wider transition"
              >
                Add Block Event Rules
              </button>
            </form>

            <div className="space-y-2 max-h-[160px] overflow-y-auto">
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Current exceptions:</span>
              {calendarBlocks.length === 0 ? (
                <p className="text-[11px] text-slate-400 italic">No calendar overrides built yet.</p>
              ) : (
                calendarBlocks.map(block => (
                  <div key={block.id} className="flex justify-between items-center p-2.5 bg-slate-50 rounded border border-slate-200 text-xs text-slate-700">
                    <div>
                      <strong>{block.date}</strong> 
                      <span className={`ml-2 text-[10px] px-1.5 py-0.2 rounded font-bold uppercase ${block.isHoliday ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}`}>
                        {block.isHoliday ? 'Holiday' : 'Leave'}
                      </span>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">{block.notes}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteBlock(block.id)}
                      className="text-slate-400 hover:text-rose-600 hover:scale-105 transition"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* PROVIDER WORKFLOW & LOG ACTIONS PANEL */}
        <div className="lg:col-span-2 space-y-6">
          {/* PENDING REQUESTS REQUIRING MANUAL ACTION */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
            <h4 className="font-extrabold text-slate-800 text-base flex items-center gap-2">
              <Clock className="text-amber-600 w-5 h-5 animate-pulse" />
              Incoming Requests Waiting Action ({pendingRequests.length})
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              {autoAccept ? 'Auto-Accept is currently ON. New bookings bypass this log.' : 'Review and accept/decline customer requests.'}
            </p>

            {pendingRequests.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200 mt-4">
                <p className="text-xs text-slate-400">Zero pending workflow steps currently require intervention.</p>
              </div>
            ) : (
              <div className="space-y-3 mt-4 animate-fade-in">
                {pendingRequests.map(r => {
                  const pObj = pets.find(p=>p.id === r.petId);
                  return (
                    <div key={r.id} className="p-4 bg-amber-50/40 border border-amber-200 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <strong className="text-slate-800 font-bold">{r.id}</strong>
                          <span className="bg-indigo-100 text-indigo-800 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase">{r.serviceType}</span>
                        </div>
                        <p className="text-slate-700 mt-1">
                          Pet: <strong>{pObj?.name}</strong> ({pObj?.breed}) • Date: <strong>{r.date}</strong> at <strong>{r.timeSlot}</strong>
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleAcceptBooking(r.id)}
                          className="px-3.5 py-1.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition"
                        >
                          Confirm & Lock Slot
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ACTIVE ASSIGNED APPOINTMENT JOBS */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
            <h4 className="font-extrabold text-slate-800 text-base">Active Assigned Schedule ({activeJobs.length})</h4>
            <p className="text-xs text-slate-400 mt-1">Coordinate client services, mark progress milestones, check in on address.</p>

            {activeJobs.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200 mt-4">
                <p className="text-xs text-slate-400">No active sessions waiting execution today.</p>
              </div>
            ) : (
              <div className="space-y-3 mt-4">
                {activeJobs.map(j => {
                  const pObj = pets.find(p=>p.id === j.petId);
                  return (
                    <div key={j.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <strong className="text-slate-800 font-extrabold">{j.id}</strong>
                          <span className="bg-sky-100 text-sky-800 text-[10px] px-2 py-0.5 rounded-full font-bold">{j.status}</span>
                        </div>
                        <p className="text-slate-700 mt-1">
                          Booking family pet: <strong>{pObj?.name}</strong> • Address: <strong className="text-indigo-600">{j.customAddress || 'Sunny Paws Villa'}</strong>
                        </p>
                        <p className="text-slate-400 text-[10px] mt-0.5">Date: {j.date} • {j.timeSlot}</p>
                      </div>

                      <div className="flex gap-2">
                        {j.status === 'Confirmed' || j.status === 'Rescheduled' ? (
                          <button
                            type="button"
                            onClick={() => handleStartService(j.id)}
                            className="px-3.5 py-1.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition shadow"
                          >
                            Mark "Checked in & Active"
                          </button>
                        ) : j.status === 'In Progress' ? (
                          <button
                            type="button"
                            onClick={() => handleCompleteService(j.id)}
                            className="px-3.5 py-1.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition shadow"
                          >
                            Mark Service "Completed"
                          </button>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* COMPLETED JOBS ARCHIVE */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
            <h4 className="font-bold text-slate-800 text-sm">Historical Archive Jobs ({historicalJobs.length})</h4>
            <div className="space-y-2 mt-3 max-h-[160px] overflow-y-auto">
              {historicalJobs.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No past sessions recorded.</p>
              ) : (
                historicalJobs.map(h => (
                  <div key={h.id} className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center text-[11px] text-slate-500">
                    <div>
                      <strong>{h.id}</strong> • Pet: {pets.find(p=>p.id===h.petId)?.name} ({h.serviceType})
                      <p className="text-[10px] text-slate-400 mt-0.5">{h.date} • {h.timeSlot}</p>
                    </div>
                    <span className="font-bold capitalize">{h.status}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
