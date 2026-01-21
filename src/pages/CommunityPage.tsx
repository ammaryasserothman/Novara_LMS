import React, { useState } from 'react';
import {
   Search, MessageSquare, Pin, CheckCircle2,
   MoreHorizontal, ThumbsUp, Reply, Send, Paperclip,
   ChevronLeft, Plus
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';
import { useAuth } from '../context/AuthContext';

// --- MOCK DATA ---
const THREADS = [
   {
      id: 't1',
      title: 'Welcome to the Course! Start Here.',
      author: { name: 'Sarah Jenkins', avatar: 'https://ui-avatars.com/api/?name=Sarah+Jenkins&background=0F172A&color=fff', role: 'Instructor' },
      date: 'Oct 1, 2024',
      preview: 'Welcome everyone to Advanced React Patterns. Please read the syllabus carefully and introduce yourself in this thread...',
      replies: 42,
      likes: 15,
      tags: ['Announcement'],
      isPinned: true,
      isResolved: false,
      category: 'General'
   },
   {
      id: 't2',
      title: 'Help with Module 2: Memoization',
      author: { name: 'David Kim', avatar: 'https://ui-avatars.com/api/?name=David+Kim&background=random', role: 'Student' },
      date: '2 hours ago',
      preview: 'I am struggling to understand when exactly to use useMemo vs just letting React re-render. Can someone explain?',
      replies: 5,
      likes: 2,
      tags: ['Question', 'Module 2'],
      isPinned: false,
      isResolved: true,
      category: 'Course Content'
   },
   {
      id: 't3',
      title: 'Project Group Formation - GMT Timezone',
      author: { name: 'Elena Rodriguez', avatar: 'https://ui-avatars.com/api/?name=Elena+Rodriguez&background=random', role: 'Student' },
      date: '5 hours ago',
      preview: 'Looking for 2 more members for the capstone project. We usually meet around 6 PM GMT.',
      replies: 12,
      likes: 4,
      tags: ['Collaboration'],
      isPinned: false,
      isResolved: false,
      category: 'General'
   },
   {
      id: 't4',
      title: 'Issue with Assignment 3 submission',
      author: { name: 'Marcus Chen', avatar: 'https://ui-avatars.com/api/?name=Marcus+Chen&background=random', role: 'Student' },
      date: '1 day ago',
      preview: 'I keep getting a timeout error when uploading the ZIP file. Is anyone else facing this?',
      replies: 3,
      likes: 0,
      tags: ['Technical'],
      isPinned: false,
      isResolved: false,
      category: 'Technical'
   }
];

const COMMENTS = [
   {
      id: 'c1',
      author: { name: 'Sarah Jenkins', avatar: 'https://ui-avatars.com/api/?name=Sarah+Jenkins&background=0F172A&color=fff', role: 'Instructor' },
      date: '1 hour ago',
      text: 'Great question, David! `useMemo` is primarily for expensive calculations. If your calculation takes less than 1ms, the overhead of `useMemo` might actually be higher than the recalculation itself.',
      likes: 8,
      isAnswer: true,
      replies: []
   },
   {
      id: 'c2',
      author: { name: 'Alex Rivera', avatar: 'https://ui-avatars.com/api/?name=Alex+Rivera&background=random', role: 'Student' },
      date: '45 mins ago',
      text: 'Thanks Sarah! That makes sense. Is there a specific tool you recommend to measure that 1ms threshold?',
      likes: 1,
      isAnswer: false,
      replies: [
         {
            id: 'c3',
            author: { name: 'Sarah Jenkins', avatar: 'https://ui-avatars.com/api/?name=Sarah+Jenkins&background=0F172A&color=fff', role: 'Instructor' },
            date: '10 mins ago',
            text: 'Yes! The React DevTools Profiler is perfect for this. I will record a quick loom video to demonstrate.',
            likes: 3,
            isAnswer: false
         }
      ]
   }
];

export const CommunityPage: React.FC = () => {
   const { user } = useAuth();
   // if (!user) return null; // Removed blocking check

   const [selectedThreadId, setSelectedThreadId] = useState<string | null>('t2'); // Default selection for demo
   const [activeTab, setActiveTab] = useState<'all' | 'content' | 'questions' | 'announcements'>('all');
   const [searchQuery, setSearchQuery] = useState('');
   const [replyText, setReplyText] = useState('');
   const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);

   const activeThread = THREADS.find(t => t.id === selectedThreadId);

   const handleThreadClick = (id: string) => {
      setSelectedThreadId(id);
      setIsMobileDetailOpen(true);
   };

   const filteredThreads = THREADS.filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.preview.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab =
         activeTab === 'all' ? true :
            activeTab === 'content' ? t.category === 'Course Content' :
               activeTab === 'questions' ? t.tags.includes('Question') :
                  activeTab === 'announcements' ? t.tags.includes('Announcement') : true;

      return matchesSearch && matchesTab;
   });

   return (
      <div className="font-sans text-slate-600 max-w-7xl mx-auto h-[calc(100vh-6rem)] flex flex-col">

         {/* --- HEADER --- */}
         <div className="flex flex-col gap-6 mb-6 shrink-0 mt-8 px-4 md:px-0">
            <div className="flex items-center justify-between">
               <div>
                  <h1 className="text-3xl font-bold text-slate-900">Community</h1>
                  <p className="text-slate-500 mt-1">Connect with {user?.role === 'instructor' ? 'students' : 'instructors'} and peers.</p>
               </div>
               <Button icon={<Plus size={18} />} className="shadow-lg shadow-novara-500/20">New Discussion</Button>
            </div>
         </div>

         {/* --- MAIN LAYOUT --- */}
         <div className="flex-1 flex gap-6 min-h-0 relative">

            {/* --- LEFT COLUMN: THREAD LIST --- */}
            <div className={cn(
               "flex flex-col w-full lg:w-96 xl:w-[450px] bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-300 absolute lg:relative inset-0 z-10 lg:z-0",
               isMobileDetailOpen ? "-translate-x-full lg:translate-x-0 opacity-0 lg:opacity-100 pointer-events-none lg:pointer-events-auto" : "translate-x-0 opacity-100"
            )}>

               {/* List Header / Search */}
               <div className="p-4 border-b border-slate-100 space-y-3 bg-white z-10">
                  <div className="relative">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                     <input
                        type="text"
                        placeholder="Search discussions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-novara-500 transition-all"
                     />
                  </div>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                     {['all', 'content', 'questions', 'announcements'].map(tab => (
                        <button
                           key={tab}
                           onClick={() => setActiveTab(tab as 'all' | 'content' | 'questions' | 'announcements')}
                           className={cn(
                              "px-3 py-1.5 rounded-lg text-xs font-bold capitalize whitespace-nowrap transition-all border",
                              activeTab === tab
                                 ? "bg-slate-900 text-white border-slate-900"
                                 : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                           )}
                        >
                           {tab}
                        </button>
                     ))}
                  </div>
               </div>

               {/* List Content */}
               <div className="flex-1 overflow-y-auto p-2 space-y-2 bg-slate-50/50">
                  {filteredThreads.map(thread => (
                     <div
                        key={thread.id}
                        onClick={() => handleThreadClick(thread.id)}
                        className={cn(
                           "p-4 rounded-xl cursor-pointer transition-all border text-left group relative",
                           selectedThreadId === thread.id
                              ? "bg-white border-novara-500 shadow-md ring-1 ring-novara-500/10"
                              : "bg-white border-slate-200 hover:border-novara-200 hover:shadow-sm"
                        )}
                     >
                        {thread.isPinned && (
                           <div className="absolute top-0 right-0 p-2 text-novara-600">
                              <Pin size={14} fill="currentColor" />
                           </div>
                        )}

                        <div className="flex items-center gap-2 mb-2">
                           <img src={thread.author.avatar} alt="" className="w-5 h-5 rounded-full" />
                           <span className="text-xs font-bold text-slate-700">{thread.author.name}</span>
                           <span className="text-[10px] text-slate-400">• {thread.date}</span>
                        </div>

                        <h3 className={cn("font-bold text-sm mb-1 line-clamp-2", selectedThreadId === thread.id ? "text-novara-900" : "text-slate-800")}>
                           {thread.title}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
                           {thread.preview}
                        </p>

                        <div className="flex items-center justify-between">
                           <div className="flex gap-2">
                              {thread.tags.map(tag => (
                                 <span key={tag} className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 text-[10px] font-medium border border-slate-200">
                                    {tag}
                                 </span>
                              ))}
                           </div>
                           <div className="flex items-center gap-3 text-xs text-slate-400">
                              <span className="flex items-center gap-1"><MessageSquare size={12} /> {thread.replies}</span>
                              {thread.isResolved && <CheckCircle2 size={14} className="text-green-500" />}
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>

            {/* --- RIGHT COLUMN: DISCUSSION DETAIL --- */}
            <div className={cn(
               "flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden absolute lg:relative inset-0 z-20 lg:z-0 transition-transform duration-300",
               isMobileDetailOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
            )}>
               {activeThread ? (
                  <>
                     {/* Thread Header */}
                     <div className="p-6 border-b border-slate-100 flex-shrink-0 bg-white">
                        <div className="flex items-start gap-4">
                           <Button
                              variant="ghost"
                              size="sm"
                              className="lg:hidden -ml-2 text-slate-400"
                              onClick={() => setIsMobileDetailOpen(false)}
                              icon={<ChevronLeft size={20} />}
                           />
                           <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                 {activeThread.tags.map(tag => (
                                    <span key={tag} className="px-2 py-1 rounded bg-novara-50 text-novara-700 text-xs font-bold uppercase tracking-wide border border-novara-100">
                                       {tag}
                                    </span>
                                 ))}
                                 {activeThread.isResolved && (
                                    <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded border border-green-100">
                                       <CheckCircle2 size={14} /> Solved
                                    </span>
                                 )}
                              </div>
                              <h2 className="text-2xl font-bold text-slate-900 mb-4">{activeThread.title}</h2>

                              <div className="flex items-center justify-between">
                                 <div className="flex items-center gap-3">
                                    <img src={activeThread.author.avatar} alt="" className="w-10 h-10 rounded-full border border-slate-100" />
                                    <div>
                                       <div className="font-bold text-slate-900 text-sm">{activeThread.author.name}</div>
                                       <div className="text-xs text-slate-500">{activeThread.author.role} • {activeThread.date}</div>
                                    </div>
                                 </div>
                                 <div className="flex gap-2">
                                    <Button size="sm" variant="outline" icon={<ThumbsUp size={16} />}>Like ({activeThread.likes})</Button>
                                    <Button size="sm" variant="ghost" icon={<MoreHorizontal size={18} />} />
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="mt-6 text-slate-700 leading-relaxed text-sm lg:text-base pl-14">
                           {activeThread.preview}
                           <br /><br />
                           <p>Any guidance would be appreciated!</p>
                        </div>
                     </div>

                     {/* Comments Area */}
                     <div className="flex-1 overflow-y-auto p-6 bg-slate-50 space-y-6">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                           <span>{activeThread.replies} Replies</span>
                           <span>Sort by: Best</span>
                        </div>

                        {COMMENTS.map(comment => (
                           <div key={comment.id} className="group">
                              <div className={cn(
                                 "bg-white p-5 rounded-2xl border shadow-sm transition-all",
                                 comment.isAnswer ? "border-green-200 ring-1 ring-green-500/20" : "border-slate-200 hover:border-novara-200"
                              )}>
                                 <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                       <img src={comment.author.avatar} alt="" className="w-8 h-8 rounded-full" />
                                       <div>
                                          <div className="flex items-center gap-2">
                                             <span className="font-bold text-slate-900 text-sm">{comment.author.name}</span>
                                             {comment.author.role === 'Instructor' && (
                                                <span className="bg-novara-500 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">Instructor</span>
                                             )}
                                          </div>
                                          <span className="text-xs text-slate-400">{comment.date}</span>
                                       </div>
                                    </div>
                                    {comment.isAnswer && (
                                       <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                          <CheckCircle2 size={12} /> Best Answer
                                       </span>
                                    )}
                                 </div>

                                 <div className="pl-11 text-slate-700 text-sm leading-relaxed mb-4">
                                    {comment.text}
                                 </div>

                                 <div className="pl-11 flex items-center gap-4">
                                    <button className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-novara-600 transition-colors">
                                       <ThumbsUp size={14} /> {comment.likes}
                                    </button>
                                    <button className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-novara-600 transition-colors">
                                       <Reply size={14} /> Reply
                                    </button>
                                 </div>
                              </div>

                              {/* Nested Replies */}
                              {comment.replies && comment.replies.length > 0 && (
                                 <div className="pl-8 pt-2 space-y-2 relative">
                                    <div className="absolute left-4 top-0 bottom-6 w-0.5 bg-slate-200"></div>
                                    {comment.replies.map(reply => (
                                       <div key={reply.id} className="relative bg-white p-4 rounded-xl border border-slate-200 shadow-sm ml-4">
                                          <div className="absolute top-4 -left-4 w-4 h-0.5 bg-slate-200"></div>
                                          <div className="flex items-center gap-2 mb-2">
                                             <img src={reply.author.avatar} alt="" className="w-6 h-6 rounded-full" />
                                             <span className="font-bold text-slate-900 text-xs">{reply.author.name}</span>
                                             <span className="text-[10px] text-slate-400">{reply.date}</span>
                                          </div>
                                          <p className="text-xs text-slate-600 leading-relaxed">{reply.text}</p>
                                       </div>
                                    ))}
                                 </div>
                              )}
                           </div>
                        ))}
                     </div>

                     {/* Reply Input */}
                     <div className="p-4 bg-white border-t border-slate-200">
                        <div className="relative">
                           <textarea
                              className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500 transition-all text-sm resize-none"
                              placeholder="Write a reply..."
                              rows={2}
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                           />
                           <div className="absolute bottom-2 right-2 flex gap-2">
                              <button className="p-1.5 text-slate-400 hover:text-novara-600 transition-colors rounded-lg hover:bg-slate-100">
                                 <Paperclip size={18} />
                              </button>
                              <button className="p-1.5 bg-novara-600 text-white rounded-lg hover:bg-novara-700 transition-colors shadow-sm">
                                 <Send size={16} />
                              </button>
                           </div>
                        </div>
                     </div>
                  </>
               ) : (
                  /* Empty State (Desktop) */
                  <div className="hidden lg:flex flex-col items-center justify-center h-full text-center p-8 bg-slate-50/50">
                     <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100 mb-6">
                        <MessageSquare size={32} className="text-slate-300" />
                     </div>
                     <h3 className="text-xl font-bold text-slate-900 mb-2">Select a conversation</h3>
                     <p className="text-slate-500 max-w-xs">
                        Choose a thread from the list to view details or start a new discussion.
                     </p>
                  </div>
               )}
            </div>

         </div>
      </div>
   );
};