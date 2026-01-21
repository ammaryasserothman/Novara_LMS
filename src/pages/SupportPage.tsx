import React, { useState } from 'react';
import {
   Search, ChevronDown, ChevronUp,
   FileText, Upload,
   CheckCircle2, Clock, Activity, Send,
   HelpCircle, Lock, Bug, Lightbulb, Mail
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';

// --- MOCK DATA ---
const FAQS = [
   {
      category: 'Account & Login',
      icon: <Lock size={20} />,
      items: [
         { id: 1, q: "How do I reset my password?", a: "Go to the Settings page > Security tab. Click on 'Change Password'. If you cannot log in, use the 'Forgot Password' link on the login screen." },
         { id: 2, q: "Can I change my email address?", a: "Yes, you can update your email address in the Profile settings. A verification link will be sent to your new email." }
      ]
   },
   {
      category: 'Courses & Lessons',
      icon: <FileText size={20} />,
      items: [
         { id: 3, q: "Why is my course progress not updating?", a: "Ensure you have watched at least 90% of a video lesson for it to be marked as complete. Try refreshing the page if the status persists." },
         { id: 4, q: "How do I download course resources?", a: "Navigate to the 'Resources' tab within a specific lesson or the Course Details page sidebar to find downloadable materials." }
      ]
   },
   {
      category: 'Technical Issues',
      icon: <Bug size={20} />,
      items: [
         { id: 5, q: "Video player is buffering constantly", a: "Check your internet connection speed. We recommend at least 5Mbps for HD playback. You can also lower the resolution in the player settings." },
         { id: 6, q: "Supported browsers", a: "NOVARA LMS is optimized for the latest versions of Chrome, Firefox, Safari, and Edge." }
      ]
   }
];

const TICKET_HISTORY = [
   { id: 'T-1024', subject: 'Quiz submission error', status: 'resolved', date: 'Oct 20, 2024' },
   { id: 'T-1045', subject: 'Certificate typo request', status: 'in_progress', date: 'Yesterday' },
];

export const SupportPage: React.FC = () => {
   const [searchQuery, setSearchQuery] = useState('');
   const [activeCategory, setActiveCategory] = useState<string>('All');
   const [expandedFaq, setExpandedFaq] = useState<number | null>(1); // Default open first
   const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

   // Filter logic
   const filteredFaqs = FAQS.filter(cat =>
      activeCategory === 'All' || cat.category === activeCategory
   ).map(cat => ({
      ...cat,
      items: cat.items.filter(item =>
         item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
         item.a.toLowerCase().includes(searchQuery.toLowerCase())
      )
   })).filter(cat => cat.items.length > 0);

   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setFormStatus('submitting');
      setTimeout(() => {
         setFormStatus('success');
         // Reset after 3 seconds
         setTimeout(() => setFormStatus('idle'), 3000);
      }, 1500);
   };

   return (
      <div className="space-y-8 font-sans text-slate-600 max-w-7xl mx-auto min-h-screen">

         {/* --- HEADER --- */}
         <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 pb-6 border-b border-slate-200">
            <div className="max-w-xl">
               <h1 className="text-3xl font-bold text-slate-900 mb-2">Support & Help</h1>
               <p className="text-slate-500 text-lg">
                  Have a question? We're here to help you. Search our knowledge base or get in touch with our team.
               </p>
            </div>

            {/* Quick System Status */}
            <div className="flex items-center gap-3 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm">
               <div className="relative">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
               </div>
               <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">System Status</span>
                  <span className="text-sm font-bold text-slate-700">All Systems Operational</span>
               </div>
            </div>
         </div>

         {/* --- QUICK LINKS ROW --- */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
               { icon: <Lock className="text-blue-500" />, title: "Reset Password", desc: "Trouble logging in?" },
               { icon: <Bug className="text-red-500" />, title: "Report a Bug", desc: "Found a glitch?" },
               { icon: <Lightbulb className="text-yellow-500" />, title: "Request Feature", desc: "Have an idea?" },
            ].map((link, i) => (
               <Card key={i} padding="sm" className="flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer group border-slate-100">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                     {React.cloneElement(link.icon as React.ReactElement<{ size: number | string }>, { size: 24 })}
                  </div>
                  <div>
                     <h3 className="font-bold text-slate-900 text-sm group-hover:text-novara-600 transition-colors">{link.title}</h3>
                     <p className="text-xs text-slate-500">{link.desc}</p>
                  </div>
               </Card>
            ))}
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* --- LEFT COLUMN: HELP CENTER --- */}
            <div className="lg:col-span-2 space-y-8">

               {/* Search & Categories */}
               <div className="space-y-6">
                  <div className="relative group">
                     <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-novara-500 transition-colors" size={20} />
                     <input
                        type="text"
                        placeholder="Search articles, topics, or keywords..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-novara-500 focus:border-transparent text-lg transition-all"
                     />
                  </div>

                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                     {['All', 'Account & Login', 'Courses & Lessons', 'Quizzes & Assignments', 'Technical Issues'].map(cat => (
                        <button
                           key={cat}
                           onClick={() => setActiveCategory(cat)}
                           className={cn(
                              "px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all",
                              activeCategory === cat
                                 ? "bg-slate-900 text-white shadow-md"
                                 : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                           )}
                        >
                           {cat}
                        </button>
                     ))}
                  </div>
               </div>

               {/* FAQ Accordions */}
               <div className="space-y-6">
                  {filteredFaqs.length > 0 ? (
                     filteredFaqs.map((section, idx) => (
                        <div key={idx} className="space-y-4">
                           <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                              {section.icon} {section.category}
                           </h3>
                           <div className="space-y-3">
                              {section.items.map((item) => (
                                 <Card
                                    key={item.id}
                                    padding="none"
                                    className={cn(
                                       "border transition-all duration-300 overflow-hidden",
                                       expandedFaq === item.id ? "border-novara-200 shadow-md ring-1 ring-novara-500/10" : "border-slate-100 hover:border-slate-300"
                                    )}
                                 >
                                    <button
                                       onClick={() => setExpandedFaq(expandedFaq === item.id ? null : item.id)}
                                       className="w-full flex items-center justify-between p-5 text-left bg-white"
                                    >
                                       <span className={cn("font-bold transition-colors", expandedFaq === item.id ? "text-novara-700" : "text-slate-700")}>
                                          {item.q}
                                       </span>
                                       {expandedFaq === item.id ? <ChevronUp size={18} className="text-novara-500" /> : <ChevronDown size={18} className="text-slate-400" />}
                                    </button>

                                    <div className={cn(
                                       "px-5 bg-slate-50/50 text-slate-600 leading-relaxed text-sm overflow-hidden transition-all duration-300 ease-in-out border-t border-slate-100",
                                       expandedFaq === item.id ? "max-h-96 py-5 opacity-100" : "max-h-0 py-0 opacity-0"
                                    )}>
                                       {item.a}
                                    </div>
                                 </Card>
                              ))}
                           </div>
                        </div>
                     ))
                  ) : (
                     <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
                        <HelpCircle size={48} className="text-slate-300 mx-auto mb-4" />
                        <h3 className="font-bold text-slate-900">No results found</h3>
                        <p className="text-slate-500 text-sm">Try a different search term or category.</p>
                     </div>
                  )}
               </div>
            </div>

            {/* --- RIGHT COLUMN: CONTACT & HISTORY --- */}
            <div className="lg:col-span-1 space-y-6">

               {/* Contact Form */}
               <div className="sticky top-24 space-y-6">
                  <Card className="border-t-4 border-t-novara-500 shadow-xl shadow-slate-200/50">
                     <div className="mb-6">
                        <h2 className="text-xl font-bold text-slate-900 mb-1">Contact Support</h2>
                        <p className="text-sm text-slate-500 flex items-center gap-2">
                           <Clock size={14} className="text-novara-600" />
                           Avg. Response: <span className="font-bold text-slate-700">2 hours</span>
                        </p>
                     </div>

                     {formStatus === 'success' ? (
                        <div className="py-12 text-center animate-fade-in">
                           <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                              <CheckCircle2 size={32} />
                           </div>
                           <h3 className="text-lg font-bold text-slate-900">Message Sent!</h3>
                           <p className="text-slate-500 text-sm mt-2">
                              Ticket #2048 created.<br />We'll get back to you shortly.
                           </p>
                           <Button
                              variant="outline"
                              className="mt-6"
                              onClick={() => setFormStatus('idle')}
                           >
                              Send Another
                           </Button>
                        </div>
                     ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                           <div>
                              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">Issue Category</label>
                              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-novara-500 transition-all">
                                 <option>General Inquiry</option>
                                 <option>Technical Problem</option>
                                 <option>Billing & Account</option>
                                 <option>Course Content</option>
                              </select>
                           </div>

                           <div>
                              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">Subject</label>
                              <input
                                 required
                                 type="text"
                                 placeholder="Brief summary of the issue"
                                 className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-novara-500 transition-all placeholder:text-slate-400"
                              />
                           </div>

                           <div>
                              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">Description</label>
                              <textarea
                                 required
                                 rows={4}
                                 placeholder="Please describe your issue in detail..."
                                 className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-novara-500 transition-all resize-none placeholder:text-slate-400"
                              />
                           </div>

                           <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center hover:bg-slate-50 cursor-pointer transition-colors">
                              <Upload size={20} className="mx-auto text-slate-400 mb-2" />
                              <span className="text-xs text-slate-500">
                                 <span className="text-novara-600 font-bold hover:underline">Upload Screenshot</span> (Optional)
                              </span>
                           </div>

                           <Button
                              type="submit"
                              className="w-full justify-center"
                              disabled={formStatus === 'submitting'}
                              icon={formStatus === 'submitting' ? <Activity className="animate-spin" size={18} /> : <Send size={18} />}
                           >
                              {formStatus === 'submitting' ? 'Sending...' : 'Submit Request'}
                           </Button>
                        </form>
                     )}
                  </Card>

                  {/* Ticket History */}
                  <Card>
                     <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-slate-900 flex items-center gap-2">
                           <Mail size={18} className="text-slate-400" /> Recent Tickets
                        </h3>
                     </div>
                     <div className="space-y-3">
                        {TICKET_HISTORY.map(ticket => (
                           <div key={ticket.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex justify-between items-center group hover:border-novara-200 transition-colors cursor-pointer">
                              <div>
                                 <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs font-mono font-bold text-slate-400">{ticket.id}</span>
                                    {ticket.status === 'resolved' ? (
                                       <span className="text-[10px] font-bold bg-green-100 text-green-700 px-1.5 py-0.5 rounded border border-green-200 uppercase">Resolved</span>
                                    ) : (
                                       <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded border border-amber-200 uppercase">In Progress</span>
                                    )}
                                 </div>
                                 <p className="text-sm font-bold text-slate-700 truncate max-w-[180px]">{ticket.subject}</p>
                              </div>
                              <span className="text-xs text-slate-400">{ticket.date}</span>
                           </div>
                        ))}
                        <Button variant="ghost" size="sm" className="w-full text-xs mt-2">View All History</Button>
                     </div>
                  </Card>
               </div>
            </div>

         </div>
      </div>
   );
};