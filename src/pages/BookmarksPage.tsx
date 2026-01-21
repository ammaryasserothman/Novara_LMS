import React, { useState } from 'react';
import {
   Bookmark, Search, Trash2, PlayCircle,
   FileText, ArrowUpRight, Clock,
   CheckCircle2, ChevronRight
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { cn } from '../utils/cn';
import { Bookmark as BookmarkType } from '../types';

// --- MOCK DATA ---
const INITIAL_BOOKMARKS: BookmarkType[] = [
   {
      id: 'b1',
      type: 'lesson',
      subtype: 'video',
      title: 'Advanced State Management Patterns',
      course: 'Advanced React Patterns',
      instructor: 'Sarah Jenkins',
      dateSaved: '2 days ago',
      progress: 45, // percentage
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
   },
   {
      id: 'b2',
      type: 'resource',
      subtype: 'pdf',
      title: 'Design System Checklist.pdf',
      course: 'UI/UX Design Systems',
      instructor: 'Marcus Chen',
      dateSaved: '1 week ago',
      size: '2.4 MB'
   },
   {
      id: 'b3',
      type: 'course',
      title: 'Enterprise Project Management',
      instructor: 'James Wilson',
      dateSaved: '2 weeks ago',
      progress: 10,
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
   },
   {
      id: 'b4',
      type: 'lesson',
      subtype: 'quiz',
      title: 'Performance Optimization Quiz',
      course: 'Advanced React Patterns',
      instructor: 'Sarah Jenkins',
      dateSaved: '3 days ago',
      duration: '15 min'
   },
   {
      id: 'b5',
      type: 'resource',
      subtype: 'link',
      title: 'External Reading: Atomic Design',
      course: 'UI/UX Design Systems',
      instructor: 'Marcus Chen',
      dateSaved: '1 month ago',
      domain: 'medium.com'
   }
];

export const BookmarksPage: React.FC = () => {
   const navigate = useNavigate();
   const [bookmarks, setBookmarks] = useState(INITIAL_BOOKMARKS);
   const [searchQuery, setSearchQuery] = useState('');
   const [activeFilter, setActiveFilter] = useState<'all' | 'lesson' | 'resource' | 'course'>('all');
   const [sortBy, setSortBy] = useState<'recent' | 'name' | 'type'>('recent');

   const removeBookmark = (id: string) => {
      setBookmarks(prev => prev.filter(b => b.id !== id));
   };

   const filteredBookmarks = bookmarks.filter(item => {
      const matchesFilter = activeFilter === 'all' || item.type === activeFilter;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
         (item.course?.toLowerCase() || '').includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
   }).sort((a, b) => {
      if (sortBy === 'name') return a.title.localeCompare(b.title);
      if (sortBy === 'type') return a.type.localeCompare(b.type);
      return 0; // Default recent (mock order)
   });

   return (
      <div className="space-y-8 font-sans text-slate-600 max-w-7xl mx-auto min-h-screen pb-20">

         {/* --- HEADER --- */}
         <div className="flex flex-col gap-6 border-b border-slate-200 pb-8">
            <div>
               <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                  <span className="hover:text-novara-600 cursor-pointer transition-colors" onClick={() => navigate('/dashboard')}>Dashboard</span>
                  <ChevronRight size={14} />
                  <span className="font-semibold text-slate-800">Bookmarks</span>
               </div>
               <h1 className="text-3xl font-bold text-slate-900">Bookmarks & Saved Content</h1>
               <p className="text-lg text-slate-500 mt-1">
                  Quick access to your saved lessons, resources, and courses.
               </p>
            </div>

            {/* Controls Toolbar */}
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">

               {/* Filters */}
               <div className="flex p-1 bg-slate-100/50 rounded-xl w-full lg:w-auto overflow-x-auto no-scrollbar">
                  {['all', 'lesson', 'resource', 'course'].map((tab) => (
                     <button
                        key={tab}
                        onClick={() => setActiveFilter(tab as 'all' | 'lesson' | 'resource' | 'course')}
                        className={cn(
                           "px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize whitespace-nowrap",
                           activeFilter === tab
                              ? "bg-white text-novara-700 shadow-sm ring-1 ring-slate-200"
                              : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                        )}
                     >
                        {tab}s
                     </button>
                  ))}
               </div>

               {/* Search & Sort */}
               <div className="flex items-center gap-3 w-full lg:w-auto">
                  <div className="relative flex-1 lg:w-64 group">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-novara-500 transition-colors" size={16} />
                     <input
                        type="text"
                        placeholder="Search saved items..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-novara-500 transition-all"
                     />
                  </div>

                  <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>

                  <select
                     value={sortBy}
                     onChange={(e) => setSortBy(e.target.value as 'recent' | 'name' | 'type')}
                     className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-novara-500 cursor-pointer"
                     aria-label="Sort bookmarks"
                  >
                     <option value="recent">Recently Saved</option>
                     <option value="name">Name (A-Z)</option>
                     <option value="type">Type</option>
                  </select>
               </div>
            </div>
         </div>

         {/* --- CONTENT GRID --- */}
         {filteredBookmarks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
               {filteredBookmarks.map((item) => (
                  <Card key={item.id} padding="none" className="group flex flex-col h-full border-slate-200 hover:border-novara-200 hover:shadow-lg transition-all duration-300">

                     {/* Thumbnail / Header Area */}
                     <div className={cn(
                        "relative h-40 overflow-hidden bg-slate-100 border-b border-slate-100",
                        item.thumbnail ? "" : "flex items-center justify-center bg-slate-50"
                     )}>
                        {item.thumbnail ? (
                           <>
                              <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors"></div>
                              {/* Play Overlay for Video Lessons */}
                              {item.subtype === 'video' && (
                                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-novara-600 shadow-lg">
                                       <PlayCircle size={24} fill="currentColor" className="text-novara-600" />
                                    </div>
                                 </div>
                              )}
                           </>
                        ) : (
                           <div className="flex flex-col items-center gap-2 text-slate-400">
                              {item.subtype === 'pdf' && <FileText size={40} className="text-red-400" />}
                              {item.subtype === 'quiz' && <CheckCircle2 size={40} className="text-purple-400" />}
                              {item.subtype === 'link' && <ArrowUpRight size={40} className="text-blue-400" />}
                              <span className="text-xs font-bold uppercase tracking-wider">{item.subtype}</span>
                           </div>
                        )}

                        {/* Type Badge */}
                        <div className="absolute top-3 left-3 flex gap-2">
                           <span className={cn(
                              "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider shadow-sm border",
                              item.type === 'course' ? "bg-novara-500 text-white border-novara-600" :
                                 item.type === 'lesson' ? "bg-white text-slate-700 border-slate-200" :
                                    "bg-white text-slate-700 border-slate-200"
                           )}>
                              {item.type}
                           </span>
                        </div>
                     </div>

                     {/* Body */}
                     <div className="p-5 flex flex-col flex-1">
                        <div className="mb-4">
                           <h3 className="font-bold text-slate-900 leading-tight mb-1 group-hover:text-novara-600 transition-colors line-clamp-2">
                              {item.title}
                           </h3>
                           <p className="text-xs text-slate-500 line-clamp-1">{item.course}</p>
                        </div>

                        {/* Metadata */}
                        <div className="space-y-3 mb-6">
                           <div className="flex items-center gap-2 text-xs text-slate-500">
                              <img src={`https://ui-avatars.com/api/?name=${item.instructor}&background=random`} className="w-5 h-5 rounded-full" alt="" />
                              <span>{item.instructor}</span>
                           </div>

                           <div className="flex items-center justify-between text-xs text-slate-400">
                              <span className="flex items-center gap-1">
                                 <Clock size={12} /> Saved {item.dateSaved}
                              </span>
                              {item.size && <span>{item.size}</span>}
                           </div>

                           {/* Progress Bar (if applicable) */}
                           {item.progress !== undefined && (
                              <div className="space-y-1">
                                 <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
                                    <span>Progress</span>
                                    <span>{item.progress}%</span>
                                 </div>
                                 <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className="bg-novara-500 h-full rounded-full" style={{ width: `${item.progress}%` }}></div>
                                 </div>
                              </div>
                           )}
                        </div>

                        {/* Actions */}
                        <div className="mt-auto flex gap-2 pt-4 border-t border-slate-50">
                           <Button size="sm" className="flex-1" onClick={() => navigate(item.type === 'course' ? `/courses/c1` : `/courses/c1`)}>
                              {item.type === 'resource' ? 'Download' : 'Resume'}
                           </Button>
                           <Button
                              size="sm"
                              variant="ghost"
                              className="text-slate-400 hover:text-red-600 hover:bg-red-50"
                              onClick={() => removeBookmark(item.id)}
                              title="Remove Bookmark"
                           >
                              <Trash2 size={16} />
                           </Button>
                        </div>
                     </div>
                  </Card>
               ))}
            </div>
         ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
               <Bookmark size={64} className="text-slate-300 mb-4" />
               <h3 className="text-xl font-semibold text-slate-600 mb-2">No bookmarks found</h3>
               <p className="text-slate-500 max-w-md">
                  You haven't saved any lessons, resources, or courses yet. Start exploring and bookmark items to access them quickly here.
               </p>
            </div>
         )}
      </div>
   );
};