import React, { useState, useMemo } from 'react';
import {
   Search, BookOpen, Clock, MoreHorizontal,
   CheckCircle, Star, ArrowUpRight,
   LayoutGrid, List
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { COURSES } from '../data/mockData';
import { cn } from '../utils/cn';
import { Course } from '../types';
import { useNavigate } from 'react-router-dom';

interface CourseWithProgress extends Course {
   progress: number;
}

export const MyCoursesPage: React.FC = () => {
   const navigate = useNavigate();
   const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
   const [searchQuery, setSearchQuery] = useState('');
   const [activeTab, setActiveTab] = useState<'all' | 'active' | 'completed' | 'saved'>('all');
   const [sortBy, setSortBy] = useState<'recent' | 'progress' | 'az'>('recent');

   const ALL_COURSES: CourseWithProgress[] = useMemo(() => {
      const baseCourses: CourseWithProgress[] = COURSES.map(c => ({
         ...c,
         progress: c.id === 'c1' ? 65 : 0
      }));

      const extraCourses: CourseWithProgress[] = [
         {
            id: 'c5',
            title: 'Full Stack Modern Next.js 14',
            instructor: 'Dr. Emily Watson',
            thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            progress: 45,
            category: 'Development',
            rating: 4.9,
            studentsCount: 3200,
            description: 'Build enterprise-ready applications with the latest Next.js features.',
            totalModules: 24,
            duration: '18h 30m',
            syllabus: []
         },
         {
            id: 'c6',
            title: 'Digital Marketing Mastery 2024',
            instructor: 'Michael Ross',
            thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            progress: 0,
            category: 'Marketing',
            rating: 4.6,
            studentsCount: 1500,
            description: 'Comprehensive guide to SEO, SEM, and Social Media Marketing strategies.',
            totalModules: 10,
            duration: '9h 15m',
            syllabus: []
         }
      ];

      return [...baseCourses, ...extraCourses];
   }, []);

   const filteredCourses = useMemo(() => {
      let result = ALL_COURSES;

      if (activeTab === 'active') result = result.filter(c => c.progress > 0 && c.progress < 100);
      if (activeTab === 'completed') result = result.filter(c => c.progress === 100);
      if (activeTab === 'saved') result = result.filter(c => c.progress === 0);

      if (searchQuery) {
         const q = searchQuery.toLowerCase();
         result = result.filter(c =>
            c.title.toLowerCase().includes(q) ||
            c.instructor.toLowerCase().includes(q) ||
            c.category.toLowerCase().includes(q)
         );
      }

      result = [...result].sort((a, b) => {
         if (sortBy === 'progress') return b.progress - a.progress;
         if (sortBy === 'az') return a.title.localeCompare(b.title);
         return 0;
      });

      return result;
   }, [activeTab, searchQuery, sortBy, ALL_COURSES]);

   return (
      <div className="space-y-8 font-sans text-slate-600 max-w-7xl mx-auto min-h-[calc(100vh-8rem)]">

         <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
               <div>
                  <h1 className="text-3xl font-bold text-slate-900">My Courses</h1>
                  <p className="text-slate-500 mt-1">Manage your learning progress and goals.</p>
               </div>
               <Button icon={<BookOpen size={18} />} className="shadow-lg shadow-novara-500/20" onClick={() => navigate('/courses')}>
                  Browse New Courses
               </Button>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
               <div className="flex p-1 bg-slate-100/50 rounded-xl w-full lg:w-auto overflow-x-auto no-scrollbar">
                  {['all', 'active', 'completed', 'saved'].map((tab) => (
                     <button
                        key={tab}
                        onClick={() => setActiveTab(tab as 'all' | 'active' | 'completed' | 'saved')}
                        className={cn(
                           "px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize whitespace-nowrap",
                           activeTab === tab
                              ? "bg-white text-novara-700 shadow-sm ring-1 ring-slate-200"
                              : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                        )}
                     >
                        {tab} Courses
                     </button>
                  ))}
               </div>

               <div className="flex items-center gap-3 w-full lg:w-auto">
                  <div className="relative flex-1 lg:w-64 group">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-novara-500 transition-colors" size={16} />
                     <input
                        type="text"
                        placeholder="Search your courses..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-novara-500 transition-all"
                     />
                  </div>

                  <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>

                  <select
                     value={sortBy}
                     onChange={(e) => setSortBy(e.target.value as 'recent' | 'progress' | 'az')}
                     className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-novara-500 cursor-pointer"
                     aria-label="Sort courses"
                  >
                     <option value="recent">Recently Accessed</option>
                     <option value="progress">Progress (High-Low)</option>
                     <option value="az">Alphabetical (A-Z)</option>
                  </select>

                  <div className="flex bg-slate-50 rounded-lg border border-slate-200 p-0.5">
                     <button
                        onClick={() => setViewMode('grid')}
                        className={cn("p-1.5 rounded transition-all", viewMode === 'grid' ? "bg-white shadow text-novara-600" : "text-slate-400 hover:text-slate-600")}
                        aria-label="Grid view"
                     >
                        <LayoutGrid size={18} />
                     </button>
                     <button
                        onClick={() => setViewMode('list')}
                        className={cn("p-1.5 rounded transition-all", viewMode === 'list' ? "bg-white shadow text-novara-600" : "text-slate-400 hover:text-slate-600")}
                        aria-label="List view"
                     >
                        <List size={18} />
                     </button>
                  </div>
               </div>
            </div>
         </div>

         {filteredCourses.length > 0 ? (
            <div className={cn(
               "grid gap-6 animate-fade-in",
               viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
            )}>
               {filteredCourses.map((course) => (
                  <Card
                     key={course.id}
                     className="group hover:border-novara-200 transition-all duration-300 flex flex-col h-full"
                     padding="none"
                  >
                     <div className={cn("relative overflow-hidden bg-slate-100", viewMode === 'list' ? "md:w-64 md:shrink-0" : "h-48 rounded-t-2xl")}>
                        {viewMode === 'list' ? (
                           <div className="flex flex-col md:flex-row h-full">
                              <div className="relative w-full md:w-64 h-48 md:h-full shrink-0">
                                 <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                 <div className="absolute top-3 left-3 flex gap-2">
                                    <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-800 shadow-sm flex items-center gap-1">
                                       {course.category}
                                    </span>
                                 </div>
                              </div>
                           </div>
                        ) : (
                           <>
                              <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                              <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors"></div>
                              <div className="absolute top-3 left-3 flex gap-2">
                                 <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-800 shadow-sm flex items-center gap-1">
                                    {course.category}
                                 </span>
                              </div>
                              {course.progress === 100 && (
                                 <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold shadow-sm flex items-center gap-1">
                                    <CheckCircle size={12} /> Completed
                                 </div>
                              )}
                           </>
                        )}
                     </div>

                     <div className={cn("flex flex-col flex-1 p-6", viewMode === 'list' && "md:flex-row md:items-center md:gap-8")}>
                        <div className="flex-1">
                           <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-novara-600 transition-colors line-clamp-1">{course.title}</h3>
                           <p className="text-sm text-slate-500 mb-4 line-clamp-2">{course.description}</p>

                           <div className="flex items-center gap-4 text-xs font-medium text-slate-400 mb-4">
                              <div className="flex items-center gap-1.5">
                                 <img src={`https://ui-avatars.com/api/?name=${course.instructor}&background=random`} alt={`${course.instructor} avatar`} className="w-5 h-5 rounded-full" />
                                 <span className="text-slate-600">{course.instructor}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                 <Clock size={14} /> {course.duration}
                              </div>
                              <div className="flex items-center gap-1">
                                 <Star size={14} className="text-yellow-400 fill-current" /> {course.rating}
                              </div>
                           </div>
                        </div>

                        <div className={cn("mt-auto pt-4 border-t border-slate-50", viewMode === 'list' && "md:mt-0 md:pt-0 md:border-t-0 md:border-l md:pl-8 md:w-64")}>
                           <div className="flex justify-between text-xs font-bold text-slate-700 mb-2">
                              <span>Progress</span>
                              <span className={course.progress === 100 ? "text-green-600" : "text-novara-600"}>{course.progress}%</span>
                           </div>
                           <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
                              <div
                                 className={cn("h-full rounded-full transition-all duration-1000", course.progress === 100 ? "bg-green-500" : "bg-novara-500")}
                                 style={{ width: `${course.progress}%` }}
                              />
                           </div>

                           <div className="flex gap-2">
                              <Button
                                 className={cn("flex-1", course.progress === 100 ? "bg-green-600 hover:bg-green-700 shadow-green-500/20" : "")}
                                 size="sm"
                                 onClick={() => navigate(`/courses/${course.id}`)}
                              >
                                 {course.progress === 0 ? 'Start Course' : course.progress === 100 ? 'View Certificate' : 'Continue'}
                                 {course.progress !== 100 && <ArrowUpRight size={16} className="ml-1" />}
                              </Button>
                              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg border border-slate-200 transition-colors" aria-label="More options">
                                 <MoreHorizontal size={18} />
                              </button>
                           </div>
                        </div>
                     </div>
                  </Card>
               ))}
            </div>
         ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-slate-200 text-center">
               <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                  <BookOpen size={40} />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">No courses found</h3>
               <p className="text-slate-500 max-w-sm mx-auto mb-6">
                  We couldn't find any courses matching your filters. Try adjusting your search or browse our catalog.
               </p>
               <Button variant="outline" onClick={() => { setSearchQuery(''); setActiveTab('all'); }}>
                  Clear Filters
               </Button>
            </div>
         )}
      </div>
   );
};