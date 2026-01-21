import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useGlobal } from '../context/GlobalContext';
import { useNavigate } from 'react-router-dom';
import { Course } from '../types';
import { WelcomeBanner } from '../components/dashboard/WelcomeBanner';
import { StatsOverview } from '../components/dashboard/StatsOverview';
import { ActiveCourseHero } from '../components/dashboard/ActiveCourseHero';
import { RecommendedList } from '../components/dashboard/RecommendedList';
import { BookOpen } from 'lucide-react';

export const Dashboard: React.FC = () => {
   const { user } = useAuth();
   if (!user) return null;
   const { courses, enrollments, getRecommendedCourses } = useGlobal();
   const navigate = useNavigate();

   // Logic: Get Active Course (Most recently accessed or highest progress < 100)
   const enrolledCourseIds = Object.keys(enrollments);
   const activeEnrollmentKey = enrolledCourseIds.find(id => enrollments[id].status === 'in_progress') || enrolledCourseIds[0];
   const activeCourse = courses.find(c => c.id === activeEnrollmentKey);
   const activeEnrollment = activeEnrollmentKey ? enrollments[activeEnrollmentKey] : null;

   // Logic: Get other enrolled courses
   const otherEnrolledCourses = enrolledCourseIds
      .filter(id => id !== activeEnrollmentKey)
      .map(id => {
         const course = courses.find(c => c.id === id);
         return course ? { ...course, progress: enrollments[id].progress } : null;
      })
      .filter((c): c is (Course & { progress: number }) => c !== null);

   const recommendations = getRecommendedCourses();

   return (
      <div className="space-y-8 font-sans text-slate-600">

         {/* --- HEADER --- */}
         <WelcomeBanner user={user} />

         {/* --- STATS ROW --- */}
         <StatsOverview activeCourse={activeCourse} enrolledCourseCount={enrolledCourseIds.length} />

         <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

            {/* --- MAIN CONTENT (Left 2/3) --- */}
            <div className="xl:col-span-2 space-y-8">

               {/* Active Course Hero */}
               <ActiveCourseHero activeCourse={activeCourse} activeEnrollment={activeEnrollment} />

               {/* Enrolled List */}
               {otherEnrolledCourses.length > 0 && (
                  <section>
                     <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-slate-900">Enrolled Courses</h2>
                        <Button variant="ghost" size="sm" className="text-novara-600" onClick={() => navigate('/courses')}>View All</Button>
                     </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {otherEnrolledCourses.map((course: Course) => (
                           <Card key={course.id} className="group hover:-translate-y-1 transition-all duration-300 border-slate-100 cursor-pointer" onClick={() => navigate(`/courses/${course.id}`)}>
                              <div className="h-40 -mx-6 -mt-6 mb-4 overflow-hidden relative rounded-t-2xl">
                                 <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                 <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-800 shadow-sm">
                                    {course.category}
                                 </div>
                              </div>
                              <h4 className="font-bold text-slate-900 mb-2 line-clamp-1">{course.title}</h4>
                              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                 <div className="text-xs text-slate-400 font-medium">{course.totalModules} Modules</div>
                                 <div className="text-xs text-slate-400 font-medium">{course.studentsCount} Students</div>
                              </div>
                           </Card>
                        ))}
                     </div>
                  </section>
               )}
            </div>

            {/* --- SIDEBAR (Right 1/3) --- */}
            <RecommendedList recommendations={recommendations} />
         </div>
      </div>
   );
};