import React, { useState } from 'react';
import {
   Flame, Clock, CheckCircle,
   Award, Star, TrendingUp, ArrowUpRight,
   Lock, Download, Share2
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';
import { useNavigate } from 'react-router-dom';

// --- MOCK DATA ---
const STATS = [
   { label: 'Total Learning Hours', value: '124h', trend: '+12% this week', icon: <Clock size={20} />, color: 'text-blue-600', bg: 'bg-blue-50' },
   { label: 'Courses Completed', value: '4', trend: 'Top 10% of class', icon: <CheckCircle size={20} />, color: 'text-green-600', bg: 'bg-green-50' },
   { label: 'Avg. Quiz Score', value: '92%', trend: '+4% vs average', icon: <TrendingUp size={20} />, color: 'text-novara-600', bg: 'bg-novara-50' },
   { label: 'Certificates', value: '3', trend: 'Latest: React Patterns', icon: <Award size={20} />, color: 'text-purple-600', bg: 'bg-purple-50' },
];

const COURSE_PROGRESS = [
   {
      id: 'c1',
      title: 'Advanced React Patterns & Performance',
      instructor: 'Sarah Jenkins',
      thumbnail: 'https://picsum.photos/400/250?random=1',
      progress: 65,
      status: 'In Progress',
      lastActive: '2 hours ago',
      totalModules: 12,
      completedModules: 8
   },
   {
      id: 'c4',
      title: 'Enterprise Project Management',
      instructor: 'James Wilson',
      thumbnail: 'https://picsum.photos/400/250?random=4',
      progress: 100,
      status: 'Completed',
      lastActive: 'Oct 15, 2024',
      totalModules: 6,
      completedModules: 6,
      certificateId: 'cert-123'
   },
   {
      id: 'c2',
      title: 'UI/UX Design Systems Fundamentals',
      instructor: 'Marcus Chen',
      thumbnail: 'https://picsum.photos/400/250?random=2',
      progress: 12,
      status: 'In Progress',
      lastActive: '3 days ago',
      totalModules: 8,
      completedModules: 1
   }
];

const ACHIEVEMENTS = [
   { id: 1, title: 'Fast Starter', desc: 'Completed first module in 24h', icon: <OptionIcon />, unlocked: true, date: 'Sep 12' },
   { id: 2, title: 'Quiz Master', desc: 'Scored 100% on 3 quizzes', icon: <Star size={24} />, unlocked: true, date: 'Oct 01' },
   { id: 3, title: '7-Day Streak', desc: 'Learned for 7 days in a row', icon: <Flame size={24} />, unlocked: true, date: 'Oct 18' },
   { id: 4, title: 'Deep Diver', desc: 'Watch 50 hours of content', icon: <Clock size={24} />, unlocked: false, progress: '32/50' },
   { id: 5, title: 'Community Pillar', desc: '5 accepted answers in forum', icon: <Share2 size={24} />, unlocked: false, progress: '1/5' },
];

function OptionIcon() {
   return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
         <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
   );
}

export const ProgressPage: React.FC = () => {
   const navigate = useNavigate();
   const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

   const filteredCourses = COURSE_PROGRESS.filter(c => {
      if (filter === 'active') return c.progress < 100;
      if (filter === 'completed') return c.progress === 100;
      return true;
   });

   return (
      <div className="space-y-8 font-sans text-slate-600 max-w-7xl mx-auto min-h-screen pb-20">

         {/* --- HEADER --- */}
         <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-2">
            <div>
               <h1 className="text-3xl font-bold text-slate-900 mb-2">Progress & Achievements</h1>
               <p className="text-lg text-slate-500">Track your learning journey and celebrate your milestones.</p>
            </div>

            <div className="flex items-center gap-4 bg-white border border-slate-200 p-2 pr-6 rounded-2xl shadow-sm">
               <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center animate-pulse">
                  <Flame size={24} fill="currentColor" />
               </div>
               <div>
                  <div className="text-2xl font-bold text-slate-900 leading-none">12 Days</div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Current Streak</div>
               </div>
            </div>
         </div>

         {/* --- SECTION 1: STATS OVERVIEW --- */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
               <Card key={i} className="flex flex-col justify-between group hover:-translate-y-1 transition-transform border-slate-100">
                  <div className="flex justify-between items-start mb-4">
                     <div className={cn("p-3 rounded-xl transition-colors", stat.bg, stat.color)}>
                        {stat.icon}
                     </div>
                     {/* Mini Sparkline Mock */}
                     <div className="flex gap-0.5 items-end h-8 opacity-30">
                        {[4, 6, 3, 7, 5, 8].map((h, idx) => (
                           <div key={idx} className={cn("w-1.5 rounded-t-sm", stat.color.replace('text-', 'bg-'))} style={{ height: `${h * 4}px` }}></div>
                        ))}
                     </div>
                  </div>
                  <div>
                     <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                     <div className="flex items-center justify-between mt-1">
                        <span className="text-sm text-slate-500 font-medium">{stat.label}</span>
                        <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">{stat.trend}</span>
                     </div>
                  </div>
               </Card>
            ))}
         </div>

         <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

            {/* --- SECTION 2: COURSE PROGRESS BREAKDOWN (Left 2/3) --- */}
            <div className="xl:col-span-2 space-y-6">
               <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <h2 className="text-xl font-bold text-slate-900">Course Progress</h2>
                  <div className="flex bg-slate-100 p-1 rounded-lg">
                     {['all', 'active', 'completed'].map(f => (
                        <button
                           key={f}
                           onClick={() => setFilter(f as 'all' | 'active' | 'completed')}
                           className={cn(
                              "px-4 py-1.5 text-sm font-medium rounded-md capitalize transition-all",
                              filter === f ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                           )}
                        >
                           {f}
                        </button>
                     ))}
                  </div>
               </div>

               <div className="space-y-4">
                  {filteredCourses.map(course => (
                     <Card key={course.id} padding="none" className="flex flex-col sm:flex-row overflow-hidden group hover:border-novara-200 transition-colors">
                        {/* Thumbnail */}
                        <div className="sm:w-48 h-32 sm:h-auto relative shrink-0">
                           <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                           <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors"></div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 p-6 flex flex-col justify-center">
                           <div className="flex justify-between items-start mb-2">
                              <div>
                                 <h3 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-novara-700 transition-colors">{course.title}</h3>
                                 <p className="text-sm text-slate-500">{course.instructor} • {course.completedModules}/{course.totalModules} Modules</p>
                              </div>
                              {course.progress === 100 && (
                                 <div className="hidden sm:block">
                                    <Award size={24} className="text-yellow-500 fill-yellow-100" />
                                 </div>
                              )}
                           </div>

                           <div className="space-y-2 mb-4">
                              <div className="flex justify-between text-xs font-bold text-slate-700">
                                 <span>{course.progress}% Complete</span>
                                 <span className="text-slate-400 font-normal">Last activity: {course.lastActive}</span>
                              </div>
                              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                 <div
                                    className={cn("h-full rounded-full transition-all duration-1000", course.progress === 100 ? "bg-green-500" : "bg-novara-500")}
                                    style={{ width: `${course.progress}%` }}
                                 />
                              </div>
                           </div>

                           <div className="flex gap-3">
                              {course.progress === 100 ? (
                                 <>
                                    <Button size="sm" variant="outline" className="flex-1 border-green-200 text-green-700 hover:bg-green-50">
                                       <Download size={16} className="mr-2" /> Download Certificate
                                    </Button>
                                    <Button size="sm" variant="ghost" onClick={() => navigate(`/courses/${course.id}`)}>Review Course</Button>
                                 </>
                              ) : (
                                 <>
                                    <Button size="sm" className="flex-1" onClick={() => navigate(`/courses/${course.id}`)}>
                                       Continue Learning <ArrowUpRight size={16} className="ml-2" />
                                    </Button>
                                    <Button size="sm" variant="outline">View Syllabus</Button>
                                 </>
                              )}
                           </div>
                        </div>
                     </Card>
                  ))}
               </div>
            </div>

            {/* --- SECTION 3: ACHIEVEMENTS & REWARDS (Right 1/3) --- */}
            <div className="xl:col-span-1 space-y-8">

               {/* Achievements Grid */}
               <div className="space-y-4">
                  <div className="flex items-center justify-between">
                     <h2 className="text-xl font-bold text-slate-900">Achievements</h2>
                     <span className="text-xs font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded-full">3/15 Unlocked</span>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                     {ACHIEVEMENTS.map(badge => (
                        <div
                           key={badge.id}
                           className={cn(
                              "flex items-center gap-4 p-3 rounded-xl border transition-all",
                              badge.unlocked
                                 ? "bg-white border-novara-100 shadow-sm"
                                 : "bg-slate-50 border-slate-100 opacity-60 grayscale"
                           )}
                        >
                           <div className={cn(
                              "w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                              badge.unlocked ? "bg-gradient-to-br from-yellow-100 to-amber-100 text-amber-600" : "bg-slate-200 text-slate-400"
                           )}>
                              {badge.unlocked ? badge.icon : <Lock size={20} />}
                           </div>
                           <div className="flex-1 min-w-0">
                              <h4 className={cn("font-bold text-sm", badge.unlocked ? "text-slate-900" : "text-slate-500")}>{badge.title}</h4>
                              <p className="text-xs text-slate-500 truncate">{badge.desc}</p>
                              {!badge.unlocked && badge.progress && (
                                 <div className="mt-1.5 w-full bg-slate-200 rounded-full h-1">
                                    <div className="bg-slate-400 h-1 rounded-full w-[40%]"></div>
                                 </div>
                              )}
                           </div>
                           {badge.unlocked && (
                              <div className="text-[10px] font-bold text-slate-400 whitespace-nowrap bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                                 {badge.date}
                              </div>
                           )}
                        </div>
                     ))}
                  </div>
                  <Button variant="ghost" className="w-full text-novara-600 text-sm">View All Badges</Button>
               </div>

               {/* Certificate Preview */}
               <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none">
                  <div className="flex items-start justify-between mb-6">
                     <div>
                        <h3 className="font-bold text-lg flex items-center gap-2">
                           <Award className="text-yellow-400" size={20} /> Latest Award
                        </h3>
                        <p className="text-slate-400 text-xs mt-1">Earned on Oct 15, 2024</p>
                     </div>
                     <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-full bg-white/10 hover:bg-white/20 text-white"><Share2 size={14} /></Button>
                  </div>

                  {/* Certificate Mini Mockup */}
                  <div className="aspect-[4/3] bg-white text-slate-900 p-4 rounded-lg relative overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform cursor-pointer">
                     <div className="absolute top-0 left-0 w-full h-2 bg-novara-500"></div>
                     <div className="border-4 border-slate-100 h-full p-4 flex flex-col items-center justify-center text-center">
                        <div className="w-10 h-10 rounded-full bg-novara-50 flex items-center justify-center text-novara-600 mb-2">
                           <Award size={20} />
                        </div>
                        <h4 className="font-serif font-bold text-lg leading-none mb-1">Certificate of Completion</h4>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-4">Presented to Alex Rivera</p>
                        <p className="text-xs font-bold text-slate-800">Enterprise Project Management</p>
                     </div>
                     <div className="absolute bottom-0 right-0 w-16 h-16 bg-yellow-400/20 rounded-full blur-xl"></div>
                  </div>

                  <Button className="w-full mt-6 bg-white text-slate-900 hover:bg-slate-100 border-none">
                     <Download size={16} className="mr-2" /> Download PDF
                  </Button>
               </Card>

            </div>

         </div>
      </div>
   );
};