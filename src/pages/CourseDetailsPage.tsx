import React, { useState } from 'react';
import { 
  PlayCircle, CheckCircle, Lock, Download, FileText, 
  Clock, Star, Users, Share2, Bookmark, 
  ChevronDown, MonitorPlay, Award, CheckCircle2, Mail, Calendar
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';
import { useNavigate, useParams } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';

export const CourseDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const { courseId } = useParams<{courseId: string}>();
  const { courses, enrollments, enrollInCourse } = useGlobal();
  
  // Get Real Data
  const course = courses.find(c => c.id === courseId);
  const enrollment = enrollments[courseId || ''];
  const isEnrolled = !!enrollment;

  const [activeModule, setActiveModule] = useState<number | null>(1);
  const [isBookmarked, setIsBookmarked] = useState(false);

  if (!course) return <div>Course not found</div>;

  const handleEnroll = () => {
    if (!isEnrolled && courseId) {
        enrollInCourse(courseId);
    }
    // Navigate to first lesson or next incomplete lesson
    navigate(`/courses/${courseId}/lessons/1-1`); // Simplification for demo
  };

  const toggleModule = (id: number) => {
    setActiveModule(activeModule === id ? null : id);
  };

  return (
    <div className="font-sans text-slate-600 min-h-screen pb-20">
      
      {/* --- HERO HEADER --- */}
      <div className="relative bg-slate-900 rounded-3xl overflow-hidden mb-8 shadow-2xl shadow-slate-900/20">
         <div className="absolute inset-0">
            <img src={course.thumbnail} alt="Course Bg" className="w-full h-full object-cover opacity-40 mix-blend-overlay" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40"></div>
         </div>

         <div className="relative z-10 p-6 lg:p-12 flex flex-col lg:flex-row gap-8 lg:gap-12 items-start lg:items-end">
            <div className="flex-1 space-y-6">
               <div className="flex flex-wrap gap-3">
                  <span className="bg-novara-500 text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider shadow-lg shadow-novara-500/20">
                     {course.category}
                  </span>
               </div>
               
               <h1 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
                  {course.title}
               </h1>

               <div className="flex flex-wrap items-center gap-6 text-slate-300 text-sm">
                  <div className="flex items-center gap-2">
                     <img src={`https://ui-avatars.com/api/?name=${course.instructor}&background=random`} className="w-8 h-8 rounded-full border border-white/20" alt="Instructor" />
                     <span className="font-medium text-white">{course.instructor}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                     <Star size={16} className="text-yellow-400 fill-current" />
                     <span className="text-white font-bold">{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                     <Users size={16} />
                     <span>{course.studentsCount.toLocaleString()} Students</span>
                  </div>
               </div>
            </div>

            {/* Actions Card */}
            <div className="w-full lg:w-80 bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex flex-col gap-4 shadow-xl">
               {isEnrolled ? (
                  <>
                    <div className="flex justify-between items-center text-white mb-2">
                        <span className="text-sm font-medium opacity-80">Your Progress</span>
                        <span className="font-bold text-novara-300">{enrollment.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-700/50 rounded-full h-2">
                        <div className="bg-novara-500 h-2 rounded-full shadow-[0_0_10px_rgba(15,164,166,0.5)]" style={{width: `${enrollment.progress}%`}}></div>
                    </div>
                    <Button size="lg" className="w-full justify-center shadow-lg shadow-novara-500/20 bg-novara-500 hover:bg-novara-400 text-white border-none" onClick={handleEnroll}>
                        <PlayCircle className="mr-2" size={20} fill="currentColor" /> {enrollment.progress > 0 ? 'Resume Course' : 'Start Learning'}
                    </Button>
                  </>
               ) : (
                   <Button size="lg" className="w-full justify-center shadow-lg shadow-novara-500/20 bg-novara-500 hover:bg-novara-400 text-white border-none" onClick={handleEnroll}>
                        Enroll Now
                   </Button>
               )}
               
               <div className="flex gap-2">
                  <Button 
                     variant="outline" 
                     className={cn(
                        "flex-1 justify-center px-3 border-white/20 hover:bg-white/10 hover:border-white/40",
                        isBookmarked ? "text-yellow-400 border-yellow-400/50 bg-yellow-400/10" : "text-white"
                     )}
                     onClick={() => setIsBookmarked(!isBookmarked)}
                  >
                     <Bookmark size={20} fill={isBookmarked ? "currentColor" : "none"} /> {isBookmarked ? 'Saved' : 'Save'}
                  </Button>
               </div>
            </div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* --- LEFT COLUMN --- */}
         <div className="lg:col-span-2 space-y-8">
            
            {/* About */}
            <Card>
               <h2 className="text-xl font-bold text-slate-900 mb-4">About this course</h2>
               <p className="leading-relaxed text-slate-600 mb-6">
                  {course.description}
               </p>
            </Card>

            {/* Syllabus */}
            <div>
               <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-slate-900">Course Content</h2>
                  <span className="text-sm text-slate-500 font-medium">
                     {course.totalModules} Modules • {course.duration} Total Length
                  </span>
               </div>
               
               <div className="space-y-4">
                  {course.syllabus.map((module) => (
                     <Card key={module.id} padding="none" className="overflow-hidden border border-slate-200 shadow-sm">
                        <div 
                           className={cn(
                              "p-4 flex items-center justify-between cursor-pointer transition-colors select-none",
                              activeModule === module.id ? "bg-slate-50" : "bg-white hover:bg-slate-50"
                           )}
                           onClick={() => toggleModule(module.id)}
                        >
                           <div className="flex items-center gap-4">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
                                 {module.id}
                              </div>
                              <div>
                                 <h4 className="font-bold text-slate-800 text-sm md:text-base">{module.title}</h4>
                                 <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <span>{module.lessons.length} Lessons</span>
                                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                    <span>{module.duration}</span>
                                 </div>
                              </div>
                           </div>
                           <ChevronDown 
                              size={20} 
                              className={cn("text-slate-400 transition-transform", activeModule === module.id ? "rotate-180" : "")} 
                           />
                        </div>

                        {activeModule === module.id && (
                           <div className="border-t border-slate-100 divide-y divide-slate-50 bg-white">
                              {module.lessons.map((lesson) => {
                                 const isComplete = enrollment?.completedLessons.includes(lesson.id);
                                 // Simple logic: if not enrolled or prev lesson incomplete, lock it (skipped for demo simplicity)
                                 const isLocked = !isEnrolled && lesson.id !== '1-1'; 

                                 return (
                                     <div 
                                        key={lesson.id} 
                                        className={cn(
                                            "p-4 pl-16 flex items-center justify-between group transition-colors",
                                            !isLocked ? "hover:bg-novara-50/50 cursor-pointer" : "opacity-70"
                                        )}
                                        onClick={() => !isLocked && navigate(`/courses/${courseId}/lessons/${lesson.id}`)}
                                     >
                                        <div className="flex items-center gap-3">
                                            {lesson.type === 'video' ? <MonitorPlay size={16} className="text-slate-400 group-hover:text-novara-500" /> : <FileText size={16} className="text-slate-400 group-hover:text-novara-500" />}
                                            <span className="text-sm font-medium text-slate-700 group-hover:text-novara-700">
                                                {lesson.title}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-xs text-slate-400 font-mono">{lesson.duration}</span>
                                            {isLocked ? (
                                                <Lock size={16} className="text-slate-300" />
                                            ) : isComplete ? (
                                                <CheckCircle size={18} className="text-green-500 fill-green-50" />
                                            ) : (
                                                <PlayCircle size={18} className="text-novara-500 fill-novara-50 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            )}
                                        </div>
                                     </div>
                                 );
                              })}
                           </div>
                        )}
                     </Card>
                  ))}
               </div>
            </div>
         </div>

         {/* --- RIGHT COLUMN --- */}
         <div className="lg:col-span-1 space-y-6">
            <Card className="border-l-4 border-l-novara-500">
               <h3 className="font-bold text-slate-900 mb-4">Course Features</h3>
               <div className="space-y-4">
                  {[
                     { icon: <MonitorPlay />, label: `${course.syllabus.reduce((acc, m) => acc + m.lessons.length, 0)} Lessons` },
                     { icon: <Award />, label: "Completion Certificate" },
                     { icon: <Calendar />, label: "Self-Paced Learning" },
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-3 text-sm text-slate-600">
                        <div className="text-novara-600">{React.cloneElement(item.icon as any, { size: 18 })}</div>
                        <span>{item.label}</span>
                     </div>
                  ))}
               </div>
            </Card>
         </div>

      </div>
    </div>
  );
};