import React, { useState, useEffect } from 'react';
import { 
  FileText, CheckCircle, Clock, AlertCircle, Calendar, 
  ChevronRight, Upload, Download, Timer, X, HelpCircle, 
  CheckSquare, ArrowLeft, MoreVertical, Play, AlertTriangle,
  Award, ChevronDown
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';
import { useNavigate, useParams } from 'react-router-dom';

// --- MOCK DATA ---
const ASSESSMENTS = [
  {
    id: 'q1',
    type: 'quiz',
    title: 'React Fundamentals Quiz',
    description: 'Test your knowledge of JSX, Props, and State.',
    dueDate: 'Oct 24, 2024 11:59 PM',
    duration: '45 mins',
    questions: 20,
    status: 'graded',
    score: 85,
    totalMarks: 100,
    attempts: '1/3',
    instructions: [
      "This quiz consists of 20 multiple-choice questions.",
      "You have 45 minutes to complete the quiz.",
      "You cannot pause the timer once started."
    ]
  },
  {
    id: 'a1',
    type: 'assignment',
    title: 'Component Library Project',
    description: 'Build a reusable button and input component with variants.',
    dueDate: 'Oct 28, 2024 11:59 PM',
    status: 'pending', // in progress
    totalMarks: 50,
    instructions: [
      "Create a button component with primary, secondary, and ghost variants.",
      "Ensure all components are fully accessible (ARIA attributes).",
      "Submit a ZIP file containing your source code and a README."
    ],
    resources: [
      { name: "Design_Specs.fig", size: "4.2 MB" },
      { name: "Starter_Template.zip", size: "1.1 MB" }
    ]
  },
  {
    id: 'q2',
    type: 'quiz',
    title: 'Advanced Hooks & Performance',
    description: 'Deep dive into useMemo, useCallback, and React.memo.',
    dueDate: 'Nov 02, 2024 11:59 PM',
    duration: '60 mins',
    questions: 30,
    status: 'not_started',
    totalMarks: 100,
    attempts: '0/1',
    instructions: [
      "This is a timed assessment.",
      "Questions are randomized.",
      "Late submissions are not accepted."
    ]
  },
  {
    id: 'a2',
    type: 'assignment',
    title: 'State Management Case Study',
    description: 'Analyze Redux vs Context API for a large-scale app.',
    dueDate: 'Oct 15, 2024 11:59 PM',
    status: 'overdue',
    totalMarks: 75,
    instructions: [
      "Write a 1500-word analysis.",
      "Include code snippets where relevant.",
      "Late penalty: -10% per day."
    ]
  }
];

// --- QUIZ QUESTION MOCK ---
const QUIZ_QUESTIONS = [
  { id: 1, text: "What is the primary purpose of useMemo?", options: ["To memorize component state", "To cache expensive calculations", "To manage side effects", "To create a reference"] },
  { id: 2, text: "Which hook replaces componentDidMount?", options: ["useEffect", "useState", "useContext", "useReducer"] },
  { id: 3, text: "What is the default behavior of useEffect?", options: ["Runs only on mount", "Runs after every render", "Runs only on update", "Runs before render"] },
];

export const AssignmentsPage: React.FC = () => {
  const navigate = useNavigate();
  const { courseId } = useParams<{courseId: string}>();
  
  // State
  const [filter, setFilter] = useState<'all' | 'quiz' | 'assignment' | 'pending' | 'completed'>('all');
  const [selectedId, setSelectedId] = useState<string>(ASSESSMENTS[1].id); // Default select second item
  const [isQuizActive, setIsQuizActive] = useState(false);
  
  // Computed
  const selectedAssessment = ASSESSMENTS.find(a => a.id === selectedId) || ASSESSMENTS[0];
  const filteredList = ASSESSMENTS.filter(a => {
    if (filter === 'all') return true;
    if (filter === 'quiz') return a.type === 'quiz';
    if (filter === 'assignment') return a.type === 'assignment';
    if (filter === 'pending') return ['pending', 'not_started', 'overdue'].includes(a.status);
    if (filter === 'completed') return ['graded', 'submitted'].includes(a.status);
    return true;
  });

  // Helpers
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'graded': return 'bg-green-50 text-green-700 border-green-100';
      case 'pending': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'overdue': return 'bg-red-50 text-red-700 border-red-100';
      case 'not_started': return 'bg-slate-100 text-slate-600 border-slate-200';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.replace('_', ' ').toUpperCase();
  };

  return (
    <div className="min-h-screen pb-20 font-sans text-slate-600">
      
      {/* --- HEADER --- */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-4 overflow-x-auto no-scrollbar whitespace-nowrap">
           <span className="hover:text-novara-600 cursor-pointer transition-colors" onClick={() => navigate('/dashboard')}>Dashboard</span>
           <ChevronRight size={14} />
           <span className="hover:text-novara-600 cursor-pointer transition-colors" onClick={() => navigate('/courses')}>My Courses</span>
           <ChevronRight size={14} />
           <span className="hover:text-novara-600 cursor-pointer transition-colors" onClick={() => navigate(`/courses/${courseId}`)}>Advanced React</span>
           <ChevronRight size={14} />
           <span className="font-semibold text-slate-900">Assessments</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
           <div>
              <h1 className="text-3xl font-bold text-slate-900">Quizzes & Assignments</h1>
              <p className="text-slate-500 mt-2">Track your progress and complete upcoming assessments.</p>
           </div>
           
           {/* Progress Widget */}
           <div className="flex items-center gap-6 bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
              <div className="flex flex-col">
                 <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Overall Grade</span>
                 <span className="text-2xl font-bold text-novara-600">92%</span>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div className="flex flex-col">
                 <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Completed</span>
                 <span className="text-2xl font-bold text-slate-800">12<span className="text-slate-400 text-lg font-normal">/15</span></span>
              </div>
           </div>
        </div>
      </div>

      {/* --- FILTERS --- */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar">
         {['all', 'quiz', 'assignment', 'pending', 'completed'].map(f => (
            <button
               key={f}
               onClick={() => setFilter(f as any)}
               className={cn(
                  "px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap border",
                  filter === f 
                     ? "bg-slate-900 text-white border-slate-900 shadow-md" 
                     : "bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
               )}
            >
               {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* --- LEFT COLUMN: ASSESSMENTS LIST --- */}
         <div className="lg:col-span-2 space-y-4">
            {filteredList.map(item => (
               <Card 
                  key={item.id} 
                  padding="md"
                  className={cn(
                     "cursor-pointer transition-all duration-200 border-2 hover:shadow-md group",
                     selectedId === item.id ? "border-novara-500 ring-4 ring-novara-500/5 bg-novara-50/10" : "border-transparent hover:border-novara-200"
                  )}
                  onClick={() => setSelectedId(item.id)}
               >
                  <div className="flex items-start justify-between gap-4">
                     {/* Icon & Content */}
                     <div className="flex gap-4">
                        <div className={cn(
                           "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                           item.type === 'quiz' ? "bg-purple-50 text-purple-600" : "bg-blue-50 text-blue-600"
                        )}>
                           {item.type === 'quiz' ? <HelpCircle size={24} /> : <FileText size={24} />}
                        </div>
                        <div>
                           <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-bold text-slate-900 group-hover:text-novara-700 transition-colors">{item.title}</h3>
                              <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-bold border", getStatusColor(item.status))}>
                                 {getStatusLabel(item.status)}
                              </span>
                           </div>
                           <p className="text-sm text-slate-500 line-clamp-1 mb-3">{item.description}</p>
                           
                           <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                              <span className={cn("flex items-center gap-1", item.status === 'overdue' ? "text-red-500 font-bold" : "")}>
                                 <Calendar size={12} /> Due: {item.dueDate}
                              </span>
                              {item.type === 'quiz' && (
                                 <span className="flex items-center gap-1"><Clock size={12} /> {item.duration}</span>
                              )}
                              <span className="flex items-center gap-1"><CheckCircle size={12} /> {item.totalMarks} Pts</span>
                           </div>
                        </div>
                     </div>

                     {/* Action Arrow (Desktop) */}
                     <div className="hidden sm:flex items-center justify-center h-12 w-12 text-slate-300 group-hover:text-novara-500 transition-colors">
                        <ChevronRight size={24} />
                     </div>
                  </div>
               </Card>
            ))}

            {filteredList.length === 0 && (
               <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                     <CheckSquare size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">No assessments found</h3>
                  <p className="text-slate-500 text-sm">Try adjusting your filters.</p>
               </div>
            )}
         </div>

         {/* --- RIGHT COLUMN: DETAILS PANEL --- */}
         <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
               <Card className="border-t-4 border-t-novara-500 shadow-xl shadow-slate-200/50">
                  {/* Detail Header */}
                  <div className="mb-6">
                     <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{selectedAssessment.type} Details</span>
                        {selectedAssessment.status === 'graded' && (
                           <div className="flex flex-col items-end">
                              <span className="text-2xl font-bold text-green-600">{selectedAssessment.score}/{selectedAssessment.totalMarks}</span>
                              <span className="text-xs font-bold text-green-600 uppercase">Score</span>
                           </div>
                        )}
                     </div>
                     <h2 className="text-xl font-bold text-slate-900 mb-2">{selectedAssessment.title}</h2>
                     <p className="text-sm text-slate-600 leading-relaxed">{selectedAssessment.description}</p>
                  </div>

                  {/* Instructions */}
                  <div className="mb-8">
                     <h3 className="font-bold text-slate-900 mb-3 text-sm">Instructions</h3>
                     <ul className="space-y-2">
                        {selectedAssessment.instructions.map((inst, i) => (
                           <li key={i} className="flex gap-2 text-sm text-slate-600 bg-slate-50 p-2 rounded">
                              <div className="w-1.5 h-1.5 rounded-full bg-novara-400 mt-1.5 shrink-0"></div>
                              {inst}
                           </li>
                        ))}
                     </ul>
                  </div>

                  {/* Submission / Start Area */}
                  {selectedAssessment.status === 'graded' ? (
                     <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
                        <Award className="mx-auto text-green-600 mb-2" size={32} />
                        <h4 className="font-bold text-green-800">Assessment Completed</h4>
                        <p className="text-xs text-green-700 mb-4">You have successfully completed this assessment.</p>
                        <Button variant="outline" className="w-full justify-center border-green-200 text-green-700 hover:bg-green-100">
                           Review Feedback
                        </Button>
                     </div>
                  ) : selectedAssessment.type === 'quiz' ? (
                     <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                           <div className="bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
                              <span className="block text-xs text-slate-400 font-bold uppercase">Time Limit</span>
                              <span className="font-bold text-slate-800">{selectedAssessment.duration}</span>
                           </div>
                           <div className="bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
                              <span className="block text-xs text-slate-400 font-bold uppercase">Attempts</span>
                              <span className="font-bold text-slate-800">{selectedAssessment.attempts}</span>
                           </div>
                        </div>
                        {selectedAssessment.status === 'not_started' ? (
                           <Button 
                              size="lg" 
                              className="w-full justify-center shadow-lg shadow-novara-500/20"
                              onClick={() => setIsQuizActive(true)}
                           >
                              Start Quiz Now
                           </Button>
                        ) : (
                           <Button variant="outline" disabled className="w-full justify-center">Quiz Closed</Button>
                        )}
                        <p className="text-xs text-center text-slate-400">
                           <AlertCircle size={12} className="inline mr-1" />
                           Timer starts immediately upon clicking.
                        </p>
                     </div>
                  ) : (
                     <div className="space-y-4">
                        {/* Assignment Upload Mock */}
                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer group">
                           <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                              <Upload size={20} />
                           </div>
                           <h4 className="font-bold text-slate-700 text-sm">Drag & drop your files</h4>
                           <p className="text-xs text-slate-400 mt-1">or click to browse (Max 50MB)</p>
                        </div>
                        
                        {/* Resources if any */}
                        {selectedAssessment.resources && (
                           <div>
                              <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Attached Resources</h4>
                              <div className="space-y-2">
                                 {selectedAssessment.resources.map((res, i) => (
                                    <div key={i} className="flex justify-between items-center p-2 bg-slate-50 border border-slate-100 rounded text-sm">
                                       <span className="flex items-center gap-2 truncate">
                                          <FileText size={14} className="text-slate-400" /> {res.name}
                                       </span>
                                       <Download size={14} className="text-novara-600 cursor-pointer" />
                                    </div>
                                 ))}
                              </div>
                           </div>
                        )}
                        
                        <Button className="w-full justify-center" disabled={selectedAssessment.status === 'overdue'}>
                           Submit Assignment
                        </Button>
                     </div>
                  )}

               </Card>
            </div>
         </div>

      </div>

      {/* --- IMMERSIVE QUIZ OVERLAY --- */}
      {isQuizActive && (
         <div className="fixed inset-0 z-50 bg-white flex flex-col animate-fade-in">
            {/* Quiz Header */}
            <div className="h-16 border-b border-slate-100 flex items-center justify-between px-6 lg:px-12 bg-white sticky top-0">
               <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-novara-50 text-novara-600 rounded-lg flex items-center justify-center font-bold">Q</div>
                  <h2 className="font-bold text-slate-900">{selectedAssessment.title}</h2>
               </div>
               
               <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 bg-slate-900 text-white px-4 py-1.5 rounded-full font-mono text-sm shadow-lg">
                     <Timer size={16} className="text-red-400 animate-pulse" />
                     <span>44:20</span>
                  </div>
                  <Button variant="ghost" onClick={() => setIsQuizActive(false)} className="text-slate-400 hover:text-red-500">
                     <X size={24} />
                  </Button>
               </div>
            </div>

            {/* Quiz Body */}
            <div className="flex-1 overflow-y-auto bg-slate-50">
               <div className="max-w-4xl mx-auto py-12 px-6">
                  
                  {/* Progress Bar */}
                  <div className="mb-8">
                     <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
                        <span>Question 1 of {selectedAssessment.questions}</span>
                        <span>5% Completed</span>
                     </div>
                     <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full w-[5%] bg-novara-500 rounded-full"></div>
                     </div>
                  </div>

                  {/* Question Card */}
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8">
                     <h3 className="text-xl font-bold text-slate-900 mb-6">
                        <span className="text-novara-500 mr-2">1.</span>
                        {QUIZ_QUESTIONS[0].text}
                     </h3>
                     <div className="space-y-3">
                        {QUIZ_QUESTIONS[0].options.map((opt, i) => (
                           <div key={i} className="flex items-center p-4 border border-slate-200 rounded-xl hover:border-novara-300 hover:bg-novara-50 transition-all cursor-pointer group">
                              <div className="w-5 h-5 rounded-full border-2 border-slate-300 mr-4 group-hover:border-novara-500"></div>
                              <span className="text-slate-700 font-medium">{opt}</span>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* Navigator */}
                  <div className="flex justify-between items-center">
                     <Button variant="outline" disabled>Previous</Button>
                     <div className="flex gap-2">
                        <Button variant="ghost" className="text-slate-500">Flag for Review</Button>
                        <Button onClick={() => {}}>Next Question</Button>
                     </div>
                  </div>

               </div>
            </div>
            
            {/* Quiz Footer */}
            <div className="bg-white border-t border-slate-200 p-4 px-6 lg:px-12 flex justify-between items-center text-sm text-slate-500">
               <span className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Answers saved automatically</span>
               <div className="flex gap-2">
                   {[1,2,3,4,5].map(n => (
                      <div key={n} className={cn("w-2 h-2 rounded-full", n === 1 ? "bg-novara-500" : "bg-slate-200")}></div>
                   ))}
               </div>
            </div>
         </div>
      )}

    </div>
  );
};