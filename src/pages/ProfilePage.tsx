import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
   Camera, Mail, Phone, MapPin, Shield, Key,
   Save, LogOut, Clock, Activity, Award,
   CheckCircle2, Globe, User, FileText
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

export const ProfilePage: React.FC = () => {
   const navigate = useNavigate();
   const { user, updateUser, logout } = useAuth();
   const [isLoading, setIsLoading] = useState(false);

   // Initialize form state from global user context
   const [formData, setFormData] = useState({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
      bio: user?.bio || '',
      role: user?.title || user?.role || 'Student'
   });

   // Calculate completion percentage based on filled fields
   const calculateCompletion = () => {
      const fieldsToCheck = [
         formData.name,
         formData.email,
         formData.phone,
         formData.address,
         formData.bio
      ];
      const filledCount = fieldsToCheck.filter(val => val && val.trim().length > 0).length;
      return Math.round((filledCount / fieldsToCheck.length) * 100);
   };

   const completionPercentage = calculateCompletion();

   const handleSave = () => {
      setIsLoading(true);
      // Simulate API call and persist data to global context
      setTimeout(() => {
         setIsLoading(false);
         updateUser({
            name: formData.name,
            phone: formData.phone,
            address: formData.address,
            bio: formData.bio
         });
      }, 1000);
   };

   const handleLogout = () => {
      logout();
      navigate('/login');
   };

   const RECENT_ACTIVITY = [
      { id: 1, action: 'Completed Module', target: 'React Hooks Deep Dive', time: '2 hours ago', icon: <CheckCircle2 size={16} className="text-green-500" /> },
      { id: 2, action: 'Submitted Assignment', target: 'UX Case Study', time: '1 day ago', icon: <FileText size={16} className="text-blue-500" /> },
      { id: 3, action: 'Joined Live Session', target: 'System Design Q&A', time: '2 days ago', icon: <Activity size={16} className="text-purple-500" /> },
      { id: 4, action: 'Earned Badge', target: 'Fast Learner', time: '3 days ago', icon: <Award size={16} className="text-amber-500" /> },
   ];

   return (
      <div className="space-y-8 font-sans text-slate-600 max-w-7xl mx-auto">

         {/* --- HEADER SECTION --- */}
         <Card className="relative overflow-hidden border-none shadow-xl shadow-slate-200/50 bg-white">
            {/* Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-slate-900 to-novara-900">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            </div>

            <div className="relative pt-16 px-6 pb-6 flex flex-col md:flex-row items-end md:items-center gap-6">
               {/* Avatar */}
               <div className="relative group shrink-0">
                  <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-slate-100 relative">
                     <img src={user?.avatar || 'https://ui-avatars.com/api/?name=User'} alt="Profile" className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                        <Camera className="text-white" size={24} />
                     </div>
                  </div>
                  <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 border-2 border-white rounded-full" title="Online"></div>
               </div>

               {/* User Info */}
               <div className="flex-1 pb-2">
                  <h1 className="text-3xl font-bold text-slate-900">{formData.name}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-slate-500 mt-1">
                     <span className="flex items-center gap-1.5"><Mail size={16} /> {formData.email}</span>
                     <span className="flex items-center gap-1.5 capitalize px-2 py-0.5 bg-novara-50 text-novara-700 rounded text-xs font-bold border border-novara-100">
                        <Shield size={12} /> {user?.role || 'Guest'}
                     </span>
                  </div>
               </div>

               {/* Actions */}
               <div className="flex gap-3 mb-2">
                  <Button variant="outline" className="border-slate-200 hover:bg-slate-50 text-slate-600">Change Password</Button>
                  <Button variant="primary" icon={<Save size={18} />} onClick={handleSave} isLoading={isLoading}>
                     {isLoading ? 'Saving...' : 'Save Changes'}
                  </Button>
               </div>
            </div>
         </Card>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* --- LEFT COLUMN: PERSONAL INFO --- */}
            <div className="lg:col-span-2 space-y-8">

               {/* Progress Card */}
               <Card className="bg-gradient-to-br from-novara-50 to-white border-novara-100">
                  <div className="flex justify-between items-center mb-2">
                     <h3 className="font-bold text-novara-900">Profile Completion</h3>
                     <span className="font-bold text-novara-600">{completionPercentage}%</span>
                  </div>
                  <div className="w-full bg-novara-100 rounded-full h-2.5">
                     <div
                        className="bg-novara-500 h-2.5 rounded-full shadow-sm transition-all duration-500 ease-out"
                        style={{ width: `${completionPercentage}%` }}
                     ></div>
                  </div>
                  <p className="text-xs text-novara-600 mt-2">
                     {completionPercentage === 100
                        ? "Great job! Your profile is fully updated."
                        : "Add your details to reach 100% completion."}
                  </p>
               </Card>

               {/* Edit Profile Form */}
               <Card>
                  <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                     <User className="text-novara-500" size={20} />
                     <h2 className="text-xl font-bold text-slate-900">Personal Information</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Full Name</label>
                        <div className="relative">
                           <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                           <input
                              type="text"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500 transition-all text-slate-700"
                           />
                        </div>
                     </div>

                     <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Email Address</label>
                        <div className="relative">
                           <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                           <input
                              type="email"
                              value={formData.email}
                              disabled
                              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed"
                           />
                        </div>
                     </div>

                     <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Phone Number</label>
                        <div className="relative">
                           <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                           <input
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500 transition-all text-slate-700"
                              placeholder="Enter phone number"
                           />
                        </div>
                     </div>

                     <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Location</label>
                        <div className="relative">
                           <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                           <input
                              type="text"
                              value={formData.address}
                              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500 transition-all text-slate-700"
                              placeholder="Enter your address"
                           />
                        </div>
                     </div>

                     <div className="md:col-span-2 space-y-2">
                        <label className="text-sm font-medium text-slate-700">Bio</label>
                        <textarea
                           rows={4}
                           value={formData.bio}
                           onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                           className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500 transition-all text-slate-700 resize-none"
                           placeholder="Tell us a bit about yourself..."
                        />
                     </div>
                  </div>
               </Card>

               {/* Security Section */}
               <Card>
                  <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                     <Key className="text-novara-500" size={20} />
                     <h2 className="text-xl font-bold text-slate-900">Security</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Current Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">New Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Confirm Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500" />
                     </div>
                  </div>
               </Card>
            </div>

            {/* --- RIGHT COLUMN: ACTIVITY & STATS --- */}
            <div className="lg:col-span-1 space-y-8">

               {/* Account Stats */}
               <Card className="bg-slate-900 text-white border-none">
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                     <Globe size={18} className="text-novara-400" /> Account Status
                  </h3>
                  <div className="space-y-4">
                     <div className="flex justify-between items-center py-2 border-b border-slate-700">
                        <span className="text-slate-400">Last Login</span>
                        <span className="font-mono text-sm">Today, 9:41 AM</span>
                     </div>
                     <div className="flex justify-between items-center py-2 border-b border-slate-700">
                        <span className="text-slate-400">Member Since</span>
                        <span className="font-mono text-sm">Sep 2023</span>
                     </div>
                     <div className="flex justify-between items-center py-2 border-b border-slate-700">
                        <span className="text-slate-400">Total Learning</span>
                        <span className="font-mono text-sm text-novara-400">124 Hours</span>
                     </div>
                  </div>
                  <Button
                     variant="outline"
                     className="w-full mt-6 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white justify-center"
                     onClick={handleLogout}
                  >
                     <LogOut size={16} className="mr-2" /> Sign Out
                  </Button>
               </Card>

               {/* Recent Activity */}
               <Card>
                  <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                     <Clock size={18} className="text-novara-500" /> Recent Activity
                  </h3>
                  <div className="relative pl-4 border-l-2 border-slate-100 space-y-8">
                     {RECENT_ACTIVITY.map((activity) => (
                        <div key={activity.id} className="relative">
                           <div className="absolute -left-[21px] top-0 bg-white border-2 border-slate-100 p-1 rounded-full">
                              {activity.icon}
                           </div>
                           <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-800">{activity.action}</span>
                              <span className="text-xs text-slate-500">{activity.target}</span>
                              <span className="text-[10px] text-slate-400 mt-1">{activity.time}</span>
                           </div>
                        </div>
                     ))}
                  </div>
                  <Button variant="ghost" size="sm" className="w-full mt-4 text-novara-600">View All History</Button>
               </Card>

               {/* Badges / Achievements */}
               <Card>
                  <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                     <Award size={18} className="text-amber-500" /> Achievements
                  </h3>
                  <div className="grid grid-cols-4 gap-2">
                     {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <div key={i} className="aspect-square rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 hover:bg-novara-50 hover:text-novara-500 transition-colors cursor-pointer" title="Badge">
                           <Award size={20} />
                        </div>
                     ))}
                  </div>
               </Card>
            </div>

         </div>
      </div>
   );
};