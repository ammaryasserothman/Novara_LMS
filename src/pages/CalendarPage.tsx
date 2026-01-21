import React, { useState } from 'react';
import {
   ChevronLeft, ChevronRight, Calendar as CalendarIcon,
   Clock, CheckCircle2, AlertCircle, Video, FileText,
   HelpCircle, MoreHorizontal, ArrowRight, Download,
   Filter, Plus
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';
import { useNavigate } from 'react-router-dom';

// --- MOCK DATA ---
const EVENTS = [
   {
      id: 'e1',
      title: 'React Fundamentals Quiz',
      course: 'Advanced React Patterns',
      type: 'quiz', // quiz, assignment, live
      date: new Date(2024, 9, 24, 14, 0), // Oct 24, 2024
      duration: '45m',
      status: 'upcoming'
   },
   {
      id: 'e2',
      title: 'Component Library Project',
      course: 'UI Design Systems',
      type: 'assignment',
      date: new Date(2024, 9, 28, 23, 59), // Oct 28, 2024
      duration: 'Est. 3h',
      status: 'due_soon'
   },
   {
      id: 'e3',
      title: 'Live Q&A: State Management',
      course: 'Advanced React Patterns',
      type: 'live',
      date: new Date(2024, 9, 26, 10, 0), // Oct 26, 2024
      duration: '1h 30m',
      status: 'upcoming'
   },
   {
      id: 'e4',
      title: 'UX Research Methods Essay',
      course: 'Digital Product Design',
      type: 'assignment',
      date: new Date(2024, 9, 15, 23, 59), // Oct 15, 2024
      duration: 'Est. 2h',
      status: 'overdue'
   },
   {
      id: 'e5',
      title: 'Capstone Project Draft',
      course: 'Enterprise Project Management',
      type: 'assignment',
      date: new Date(2024, 10, 5, 12, 0), // Nov 5, 2024
      duration: 'Est. 5h',
      status: 'upcoming'
   }
];

// Helper to get type styles
const getTypeStyles = (type: string) => {
   switch (type) {
      case 'quiz': return { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-100', dot: 'bg-indigo-500', icon: HelpCircle };
      case 'assignment': return { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-100', dot: 'bg-teal-500', icon: FileText };
      case 'live': return { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-100', dot: 'bg-orange-500', icon: Video };
      default: return { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-100', dot: 'bg-slate-500', icon: CalendarIcon };
   }
};

export const CalendarPage: React.FC = () => {
   const navigate = useNavigate();
   const [currentDate, setCurrentDate] = useState(new Date(2024, 9, 1)); // Start at Oct 2024 for demo
   const [view, setView] = useState<'month' | 'week' | 'day'>('month');
   const [filter, setFilter] = useState<'all' | 'quiz' | 'assignment' | 'live'>('all');
   const [selectedEvent, setSelectedEvent] = useState<typeof EVENTS[0] | null>(null);

   // Calendar Logic
   const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
   const startDayOfWeek = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay(); // 0 = Sun

   const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
   const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

   // Filter Events
   const filteredEvents = EVENTS.filter(e => filter === 'all' || e.type === filter);

   // Events for the current month view
   const getEventsForDay = (day: number) => {
      return filteredEvents.filter(e =>
         e.date.getDate() === day &&
         e.date.getMonth() === currentDate.getMonth() &&
         e.date.getFullYear() === currentDate.getFullYear()
      );
   };

   const upcomingDeadlines = [...filteredEvents].sort((a, b) => a.date.getTime() - b.date.getTime()).filter(e => e.date >= new Date(2024, 9, 20)); // Mock "today" as Oct 20

   return (
      <div className="space-y-8 font-sans text-slate-600 max-w-7xl mx-auto min-h-screen pb-20">

         {/* --- HEADER --- */}
         <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 border-b border-slate-200 pb-8">
            <div>
               <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                  <span className="hover:text-novara-600 cursor-pointer transition-colors" onClick={() => navigate('/dashboard')}>Dashboard</span>
                  <ArrowRight size={14} />
                  <span className="font-semibold text-slate-800">Calendar</span>
               </div>
               <h1 className="text-3xl font-bold text-slate-900">Calendar & Deadlines</h1>
               <p className="text-lg text-slate-500 mt-1">
                  Stay on track with your learning schedule.
               </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
               {/* View Toggles */}
               <div className="flex bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
                  {['month', 'week', 'day'].map((v) => (
                     <button
                        key={v}
                        onClick={() => setView(v as 'month' | 'week' | 'day')}
                        className={cn(
                           "flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-bold capitalize transition-all",
                           view === v
                              ? "bg-white text-slate-900 shadow-sm"
                              : "text-slate-500 hover:text-slate-700"
                        )}
                     >
                        {v}
                     </button>
                  ))}
               </div>

               {/* Sync Button */}
               <Button variant="outline" icon={<CalendarIcon size={16} />} className="hidden sm:flex">Sync Calendar</Button>
               <Button icon={<Plus size={18} />}>Add Reminder</Button>
            </div>
         </div>

         <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">

            {/* --- LEFT COLUMN: CALENDAR GRID --- */}
            <div className="xl:col-span-3 space-y-6">

               {/* Toolbar */}
               <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <div className="flex items-center gap-4">
                     <div className="flex items-center gap-1">
                        <button onClick={handlePrevMonth} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"><ChevronLeft size={20} /></button>
                        <h2 className="text-xl font-bold text-slate-900 min-w-[180px] text-center">
                           {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </h2>
                        <button onClick={handleNextMonth} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"><ChevronRight size={20} /></button>
                     </div>
                     <button
                        className="text-sm font-medium text-novara-600 hover:text-novara-700"
                        onClick={() => setCurrentDate(new Date(2024, 9, 1))} // Reset to mock today
                     >
                        Today
                     </button>
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 no-scrollbar">
                     <Filter size={16} className="text-slate-400 mr-2 shrink-0" />
                     {['all', 'quiz', 'assignment', 'live'].map(f => (
                        <button
                           key={f}
                           onClick={() => setFilter(f as 'all' | 'quiz' | 'assignment' | 'live')}
                           className={cn(
                              "px-3 py-1.5 rounded-full text-xs font-bold capitalize border transition-colors whitespace-nowrap",
                              filter === f
                                 ? "bg-slate-800 text-white border-slate-800"
                                 : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
                           )}
                        >
                           {f}
                        </button>
                     ))}
                  </div>
               </div>

               {/* Month Grid */}
               <Card padding="none" className="overflow-hidden min-h-[600px] flex flex-col">
                  {/* Day Headers */}
                  <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
                     {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="py-3 text-center text-xs font-bold text-slate-400 uppercase tracking-wider">
                           {day}
                        </div>
                     ))}
                  </div>

                  {/* Days */}
                  <div className="grid grid-cols-7 flex-1 auto-rows-fr bg-slate-200 gap-px">
                     {/* Empty padding days */}
                     {[...Array(startDayOfWeek)].map((_, i) => (
                        <div key={`empty-${i}`} className="bg-slate-50/50 min-h-[100px]" />
                     ))}

                     {/* Actual days */}
                     {[...Array(daysInMonth)].map((_, i) => {
                        const day = i + 1;
                        const isToday = day === 24 && currentDate.getMonth() === 9; // Mock today as Oct 24
                        const dayEvents = getEventsForDay(day);

                        return (
                           <div key={day} className={cn("bg-white p-2 min-h-[120px] group hover:bg-slate-50 transition-colors relative", isToday && "bg-blue-50/30")}>
                              <div className="flex justify-between items-start mb-2">
                                 <span className={cn(
                                    "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full",
                                    isToday ? "bg-novara-600 text-white font-bold shadow-md" : "text-slate-700"
                                 )}>
                                    {day}
                                 </span>
                                 {dayEvents.length > 0 && (
                                    <span className="text-[10px] font-bold text-slate-400">{dayEvents.length} items</span>
                                 )}
                              </div>

                              <div className="space-y-1.5">
                                 {dayEvents.map(event => {
                                    const styles = getTypeStyles(event.type);
                                    return (
                                       <button
                                          key={event.id}
                                          onClick={() => setSelectedEvent(event)}
                                          className={cn(
                                             "w-full text-left px-2 py-1.5 rounded-md text-xs font-medium border truncate transition-all hover:shadow-sm",
                                             styles.bg, styles.text, styles.border
                                          )}
                                       >
                                          <div className={cn("w-1.5 h-1.5 rounded-full inline-block mr-1.5", styles.dot)}></div>
                                          {event.title}
                                       </button>
                                    );
                                 })}
                              </div>
                           </div>
                        );
                     })}
                  </div>
               </Card>
            </div>

            {/* --- RIGHT COLUMN: UPCOMING DEADLINES --- */}
            <div className="xl:col-span-1 space-y-6">
               <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-slate-900">Upcoming Deadlines</h2>
               </div>

               <div className="space-y-4">
                  {upcomingDeadlines.length > 0 ? (
                     upcomingDeadlines.map((event) => {
                        const styles = getTypeStyles(event.type);
                        const isUrgent = event.status === 'due_soon' || event.status === 'overdue';

                        return (
                           <Card
                              key={event.id}
                              padding="sm"
                              className={cn(
                                 "border-l-4 hover:shadow-md transition-shadow cursor-pointer group",
                                 isUrgent ? "border-l-red-500" : "border-l-slate-200 hover:border-l-novara-400"
                              )}
                              onClick={() => setSelectedEvent(event)}
                           >
                              <div className="flex justify-between items-start mb-2">
                                 <span className={cn("text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded", styles.bg, styles.text)}>
                                    {event.type}
                                 </span>
                                 {isUrgent && (
                                    <span className="flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-100 uppercase">
                                       <AlertCircle size={10} /> {event.status === 'overdue' ? 'Overdue' : 'Due Soon'}
                                    </span>
                                 )}
                              </div>

                              <h3 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-novara-700 transition-colors">
                                 {event.title}
                              </h3>
                              <p className="text-xs text-slate-500 mb-3 line-clamp-1">{event.course}</p>

                              <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
                                 <span className={cn("flex items-center gap-1.5 font-medium", isUrgent ? "text-red-500" : "")}>
                                    <Clock size={14} />
                                    {event.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} • {event.date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                 </span>
                              </div>
                           </Card>
                        );
                     })
                  ) : (
                     <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
                        <CheckCircle2 size={40} className="mx-auto text-slate-300 mb-3" />
                        <p className="text-slate-500 font-medium">All caught up!</p>
                        <p className="text-xs text-slate-400">No deadlines for the next 7 days.</p>
                     </div>
                  )}
               </div>

               {/* Sync Hint */}
               <div className="bg-slate-900 rounded-xl p-6 text-white text-center shadow-lg">
                  <CalendarIcon className="mx-auto mb-3 text-novara-400" size={24} />
                  <h4 className="font-bold mb-1">Sync to Calendar</h4>
                  <p className="text-xs text-slate-400 mb-4">Get deadlines delivered to your Google or Apple Calendar.</p>
                  <Button size="sm" variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white justify-center">
                     Connect Account
                  </Button>
               </div>
            </div>

         </div>

         {/* --- EVENT MODAL --- */}
         {selectedEvent && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
               <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                  <div className={cn("h-32 p-6 flex items-start justify-end", getTypeStyles(selectedEvent.type).bg)}>
                     <button
                        onClick={() => setSelectedEvent(null)}
                        className="p-2 bg-white/50 hover:bg-white rounded-full transition-colors text-slate-600"
                     >
                        <ArrowRight size={20} className="rotate-45" /> {/* Close icon visual hack using rotate */}
                     </button>
                  </div>

                  <div className="px-8 pb-8 -mt-12 relative">
                     <div className={cn(
                        "w-24 h-24 rounded-2xl border-4 border-white shadow-lg flex items-center justify-center mb-4 text-white text-3xl font-bold",
                        getTypeStyles(selectedEvent.type).dot
                     )}>
                        {selectedEvent.date.getDate()}
                     </div>

                     <span className={cn("text-xs font-bold uppercase tracking-wider px-2 py-1 rounded mb-2 inline-block", getTypeStyles(selectedEvent.type).bg, getTypeStyles(selectedEvent.type).text)}>
                        {selectedEvent.type}
                     </span>

                     <h2 className="text-2xl font-bold text-slate-900 mb-2">{selectedEvent.title}</h2>
                     <p className="text-slate-500 font-medium mb-6">{selectedEvent.course}</p>

                     <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3 text-sm text-slate-600">
                           <CalendarIcon size={18} className="text-slate-400" />
                           <span>{selectedEvent.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-600">
                           <Clock size={18} className="text-slate-400" />
                           <span>Due at {selectedEvent.date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} • Duration: {selectedEvent.duration}</span>
                        </div>
                        {selectedEvent.status === 'overdue' && (
                           <div className="flex items-center gap-3 text-sm text-red-600 font-bold bg-red-50 p-3 rounded-lg border border-red-100">
                              <AlertCircle size={18} />
                              <span>This item is overdue.</span>
                           </div>
                        )}
                     </div>

                     <div className="flex gap-3">
                        <Button className="flex-1 justify-center shadow-lg shadow-novara-500/20" onClick={() => {
                           setSelectedEvent(null);
                           navigate(selectedEvent.type === 'assignment' ? `/courses/c1/assignments` : `/courses/c1`); // Mock navigation
                        }}>
                           Go to {selectedEvent.type === 'live' ? 'Session' : 'Assessment'}
                        </Button>
                        <Button variant="outline" className="px-3" icon={<Download size={18} />} />
                        <Button variant="outline" className="px-3" icon={<MoreHorizontal size={18} />} />
                     </div>
                  </div>
               </div>
            </div>
         )}

      </div>
   );
};