import React, { useState } from 'react';
import { Save, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { UserSettings } from '../types';
import { ProfileSettings } from '../components/settings/ProfileSettings';
import { SecuritySettings } from '../components/settings/SecuritySettings';
import { NotificationSettings } from '../components/settings/NotificationSettings';
import { PreferencesSettings } from '../components/settings/PreferencesSettings';

export const SettingsPage: React.FC = () => {
   const { user, updateUser } = useAuth();
   if (!user) return null;
   const [isLoading, setIsLoading] = useState(false);

   // Settings State
   const [settings, setSettings] = useState<UserSettings>({
      fullName: user.name,
      email: user.email,
      language: 'English (US)',
      theme: 'light',
      twoFactor: true,
      notifications: {
         email: true,
         push: true,
         sms: false,
         updates: true,
      },
      privacy: {
         publicProfile: true,
         showCourses: true,
      }
   });

   const handleUpdate = (updates: Partial<UserSettings>) => {
      setSettings(prev => ({ ...prev, ...updates }));
   };

   const handleSave = () => {
      setIsLoading(true);
      // Simulate API save
      setTimeout(() => {
         setIsLoading(false);
         updateUser({ name: settings.fullName, email: settings.email });
      }, 1500);
   };

   return (
      <div className="space-y-8 font-sans text-slate-600 max-w-7xl mx-auto">

         {/* --- HEADER SECTION --- */}
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-6">
            <div>
               {/* Breadcrumbs */}
               <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                  <span className="hover:text-novara-600 cursor-pointer transition-colors">Dashboard</span>
                  <ChevronRight size={14} />
                  <span className="font-semibold text-slate-800">Settings</span>
               </div>

               <div className="flex items-center gap-4">
                  <div className="relative">
                     <img src={user.avatar} alt="Avatar" className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
                     <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                     <h1 className="text-2xl font-bold text-slate-900 leading-tight">{user.name}</h1>
                     <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 capitalize">
                        {user.role} Account
                     </span>
                  </div>
               </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
               <Button variant="ghost" className="flex-1 md:flex-none border border-slate-200 hover:border-slate-300 bg-white">Cancel</Button>
               <Button variant="primary" icon={<Save size={18} />} onClick={handleSave} disabled={isLoading} className="flex-1 md:flex-none">
                  {isLoading ? 'Saving Changes...' : 'Save Changes'}
               </Button>
            </div>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* --- LEFT COLUMN: ACCOUNT SETTINGS --- */}
            <div className="lg:col-span-2 space-y-8">
               <ProfileSettings settings={settings} onUpdate={handleUpdate} />
               <SecuritySettings settings={settings} onUpdate={handleUpdate} />
            </div>

            {/* --- RIGHT COLUMN: PREFERENCES --- */}
            <div className="lg:col-span-1 space-y-8">
               <NotificationSettings settings={settings} onUpdate={handleUpdate} />
               <PreferencesSettings settings={settings} onUpdate={handleUpdate} />
            </div>
         </div>
      </div>
   );
};