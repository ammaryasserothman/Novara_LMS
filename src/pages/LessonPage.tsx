import React, { useState, useEffect } from 'react';
import { 
  Play, CheckCircle, ChevronLeft, ChevronRight, 
  Download, FileText, MessageSquare, PenTool, 
  Bookmark, Share2, PlayCircle, CheckCircle2, Lock
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';
import { useNavigate, useParams } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';

export const LessonPage: React.FC = () => {
  const navigate = useNavigate();
  const { courseId, lessonId } = useParams<{courseId: string, lessonId: string}>();
  const { courses, enrollments, markLessonComplete } = useGlobal();
  
  const [activeTab, setActiveTab] = useState<'overview' | 'notes' | 'discussion'>('overview');
  const [noteContent, setNoteContent] = useState('');

  // 1. Data Retrieval Logic
  const course = courses.find(c => c.id === courseId);
  const enrollment = enrollments[courseId || ''];
  
  // Flatten syllabus to find current lesson
  const allModules = course?.syllabus || [];
  const allLessons = allModules.flatMap(m => m.lessons);
  const currentLessonIndex = allLessons.findIndex(l => l.id === lessonId);
  const currentLesson = allLessons[currentLessonIndex];
  
  // Navigation Logic
  const prevLesson = currentLessonIndex > 0 ? allLessons[currentLessonIndex - 1] : null;
  const nextSequentialLesson = currentLessonIndex < allLessons.length - 1 ? allLessons[currentLessonIndex + 1] : null;
  
  const isCompleted = enrollment?.completedLessons.includes(lessonId || '') || false;

  // 2. Action Logic
  const handleComplete = () => {
    if (courseId && lessonId) {
       markLessonComplete(courseId, lessonId);
       
       // Logic: If transitioning from incomplete to complete, auto-advance
       if (!isCompleted) {
          if (nextSequentialLesson) {
             // Small delay to let user see the checkmark animation
             setTimeout(() => {
                navigate(`/courses/${courseId}/lessons/${nextSequentialLesson.id}`);
             }, 800);
          } else {
             // End of course
             setTimeout(() => {
                navigate(`/courses/${courseId}`);
             }, 800);
          }
       }
    }
  };

  if (!course || !currentLesson) {
     return <div className="p-12 text-center">Lesson not found</div>;
  }

  // Find module title for current lesson
  const currentModule = allModules.find(m => m.lessons.some(l => l.id === lessonId));

  return (
    <div className="min-h-screen pb-20 font-sans text-slate-600">
      
      {/* --- HEADER --- */}
      <div className="mb-6 flex flex-col gap-4">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-slate-500 overflow-x-auto no-scrollbar whitespace-nowrap">
           <span className="hover:text-novara-600 cursor-pointer transition-colors" onClick={() => navigate('/dashboard')}>Dashboard</span>
           <ChevronRight size={14} />
           <span className="hover:text-novara-600 cursor-pointer transition-colors" onClick={() => navigate('/courses')}>My Courses</span>
           <ChevronRight size={14} />
           <span className="hover:text-novara-600 cursor-pointer transition-colors" onClick={() => navigate(`/courses/${courseId}`)}>{course.title}</span>
           <ChevronRight size={14} />
           <span className="font-semibold text-slate-900 truncate">{currentLesson.title}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
           <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900">{currentLesson.title}</h1>
              <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                 <span className="bg-novara-50 text-novara-700 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide border border-novara-100">
                    {currentModule?.title}
                 </span>
              </div>
           </div>
           
           <div className="flex items-center gap-3">
              <Button 
                variant={isCompleted ? "primary" : "outline"} 
                className={cn(
                    "transition-all duration-300 transform", 
                    isCompleted ? "bg-green-600 border-green-600 hover:bg-green-700 shadow-green-500/20" : "hover:scale-105"
                )}
                onClick={handleComplete}
              >
                 {isCompleted ? (
                   <><CheckCircle size={18} className="mr-2" /> Completed</>
                 ) : (
                   <><CheckCircle size={18} className="mr-2" /> Mark Complete</>
                 )}
              </Button>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
         
         {/* --- LEFT COLUMN: CONTENT --- */}
         <div className="lg:col-span-2 xl:col-span-3 space-y-6">
            
            {/* Mock Video Player */}
            <div className="relative aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/10 group cursor-pointer" onClick={!isCompleted ? handleComplete : undefined}>
               <img src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" alt="Video Thumbnail" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-novara-500/90 backdrop-blur-sm rounded-full flex items-center justify-center pl-2 text-white shadow-xl shadow-novara-500/30 group-hover:scale-110 transition-transform duration-300">
                     <Play size={32} fill="currentColor" />
                  </div>
               </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center">
               <Button 
                  variant="outline" 
                  disabled={!prevLesson} 
                  icon={<ChevronLeft size={16} />}
                  onClick={() => prevLesson && navigate(`/courses/${courseId}/lessons/${prevLesson.id}`)}
               >
                  Previous
               </Button>
               {nextSequentialLesson ? (
                  <Button 
                     variant="outline" 
                     onClick={() => navigate(`/courses/${courseId}/lessons/${nextSequentialLesson.id}`)}
                  >
                     Next <ChevronRight size={16} className="ml-2" />
                  </Button>
               ) : (
                  <Button variant="primary" disabled={!isCompleted} onClick={() => navigate(`/courses/${courseId}`)}>
                     Finish Course
                  </Button>
               )}
            </div>

            {/* Content Tabs */}
            <div className="flex flex-col gap-6">
               <div className="flex border-b border-slate-200">
                  {[
                     { id: 'overview', label: 'Overview', icon: FileText },
                     { id: 'notes', label: 'My Notes', icon: PenTool },
                  ].map(tab => (
                     <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={cn(
                           "flex items-center gap-2 px-6 py-4 text-sm font-bold border-b-2 transition-colors",
                           activeTab === tab.id 
                              ? "border-novara-500 text-novara-600" 
                              : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                        )}
                     >
                        <tab.icon size={16} />
                        {tab.label}
                     </button>
                  ))}
               </div>

               {/* TAB CONTENT */}
               <div className="animate-fade-in">
                  {activeTab === 'overview' && (
                     <Card>
                        <h3 className="text-lg font-bold text-slate-900 mb-4">About this lesson</h3>
                        <p className="leading-relaxed text-slate-600 mb-6">
                           In this lesson covering <strong>{currentLesson.title}</strong>, we will explore the core concepts required to master this module. Please ensure you have completed the previous exercises.
                        </p>
                     </Card>
                  )}
                  {activeTab === 'notes' && (
                     <Card>
                        <div className="flex items-center justify-between mb-4">
                           <h3 className="text-lg font-bold text-slate-900">Personal Notes</h3>
                        </div>
                        <textarea 
                           className="w-full h-64 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500 text-slate-700 leading-relaxed resize-none"
                           placeholder="Type your notes here..."
                           value={noteContent}
                           onChange={(e) => setNoteContent(e.target.value)}
                        />
                     </Card>
                  )}
               </div>
            </div>
         </div>

         {/* --- RIGHT COLUMN: SIDEBAR --- */}
         <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
               
               <Card padding="none" className="overflow-hidden border-novara-100 shadow-lg shadow-novara-500/5">
                  <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                     <h3 className="font-bold text-slate-900">Course Content</h3>
                  </div>
                  <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
                     {course.syllabus.map(module => (
                        <div key={module.id} className="border-b border-slate-100 last:border-0">
                           <div className="px-4 py-3 bg-slate-50/50">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">{module.title}</h4>
                           </div>
                           <div>
                              {module.lessons.map(lesson => {
                                 const isLessonCompleted = enrollment?.completedLessons.includes(lesson.id);
                                 const isActive = lesson.id === lessonId;
                                 
                                 return (
                                    <div 
                                       key={lesson.id}
                                       className={cn(
                                          "px-4 py-3 flex items-start gap-3 border-l-4 transition-all cursor-pointer group",
                                          isActive 
                                             ? "bg-novara-50 border-l-novara-500" 
                                             : "bg-white border-l-transparent hover:bg-slate-50"
                                       )}
                                       onClick={() => navigate(`/courses/${courseId}/lessons/${lesson.id}`)}
                                    >
                                       <div className="mt-0.5">
                                          {isLessonCompleted ? (
                                             <CheckCircle2 size={16} className="text-green-500" />
                                          ) : (
                                             <PlayCircle size={16} className={cn("transition-colors", 
                                                isActive ? "text-novara-600" : "text-slate-400 group-hover:text-novara-400"
                                             )} />
                                          )}
                                       </div>
                                       <div>
                                          <p className={cn(
                                             "text-sm font-medium leading-tight mb-1 transition-colors",
                                             isActive ? "text-novara-900" : "text-slate-700 group-hover:text-novara-700"
                                          )}>
                                             {lesson.title}
                                          </p>
                                          <span className="text-xs text-slate-400">{lesson.duration}</span>
                                       </div>
                                    </div>
                                 );
                              })}
                           </div>
                        </div>
                     ))}
                  </div>
               </Card>
            </div>
         </div>

      </div>
    </div>
  );
};