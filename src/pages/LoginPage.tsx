import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
   Mail, Lock, Eye, EyeOff, Check,
   Globe, HelpCircle, MousePointer2, Play
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Logo } from '../components/ui/Logo';

// SVG Icons for Socials
const GoogleIcon = ({ className }: { className?: string }) => (
   <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M21.35 11.1H12v2.8h5.35c-.2 1.2-.9 2.2-1.9 2.9v2.4h3.1c1.8-1.7 2.8-4.1 2.8-6.9 0-.7-.1-1.3-.2-1.9z" fill="currentColor" />
      <path d="M12 21c2.6 0 4.8-.9 6.4-2.3l-3.1-2.4c-.8.6-1.9 1-3.3 1-2.6 0-4.7-1.7-5.5-4.1H3.3v2.5C4.9 18.9 8.2 21 12 21z" fill="currentColor" />
      <path d="M6.5 13.2c-.2-.7-.3-1.4-.3-2.2s.1-1.5.3-2.2V6.3H3.3C2.5 7.9 2 9.9 2 12s.5 4.1 1.3 5.7l3.2-2.5z" fill="currentColor" />
      <path d="M12 5.4c1.4 0 2.7.5 3.7 1.4l2.7-2.7C16.8 2.5 14.6 1.6 12 1.6 8.2 1.6 4.9 3.7 3.3 6.3l3.2 2.5c.8-2.3 2.9-4 5.5-4z" fill="currentColor" />
   </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
   <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
   </svg>
);

const AppleIcon = ({ className }: { className?: string }) => (
   <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.62 3.75-1.62 1.54.01 2.94.81 3.86 2.16-3.3 1.83-2.61 5.92.74 7.23-.55 1.56-1.57 3.33-3.43 4.46zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
   </svg>
);

export const LoginPage: React.FC = () => {
   const navigate = useNavigate();
   const { login, isLoading, error, isAuthenticated } = useAuth();

   // Redirect if already logged in
   React.useEffect(() => {
      if (isAuthenticated) {
         navigate('/dashboard');
      }
   }, [isAuthenticated, navigate]);

   const [showPassword, setShowPassword] = useState(false);
   const [formData, setFormData] = useState({
      email: '',
      password: '',
      rememberMe: false
   });
   const [localError, setLocalError] = useState<string | null>(null);

   const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      setLocalError(null);

      try {
         await login(formData.email, formData.password);
         // Navigation happens via useEffect or successful promise resolution
         navigate('/dashboard');
      } catch {
         setLocalError('Invalid email or password');
      }
   };

   return (
      <div className="min-h-screen w-full flex flex-col bg-white font-sans text-slate-600 overflow-x-hidden">

         {/* --- HEADER --- */}
         <header className="w-full max-w-7xl mx-auto p-6 md:px-8 flex justify-between items-center z-50">
            {/* Logo */}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/')}>
               <div className="w-10 h-10 flex items-center justify-center text-novara-500">
                  <Logo className="w-full h-full" />
               </div>
               <span className="text-2xl font-bold text-novara-500 tracking-tight font-sans">NOVARA</span>
            </div>

            {/* Top Right Icons */}
            <div className="flex items-center gap-4">
               <button className="p-2 text-novara-200 hover:text-novara-500 transition-colors rounded-full hover:bg-novara-50" title="Change Language">
                  <Globe size={24} />
               </button>
               <button className="p-2 text-novara-200 hover:text-novara-500 transition-colors rounded-full hover:bg-novara-50" title="Help">
                  <HelpCircle size={24} />
               </button>
            </div>
         </header>

         <div className="flex-1 flex flex-col lg:flex-row max-w-7xl mx-auto w-full items-center">

            {/* --- LEFT SIDE: ILLUSTRATION COMPOSITION --- */}
            <div className="hidden lg:flex w-1/2 relative items-center justify-center p-12">
               <div className="relative w-[600px] h-[600px] flex items-center justify-center">

                  {/* Connecting Lines (Behind) */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                     {/* Top Left Line */}
                     <path d="M180,200 Q200,250 250,280" fill="none" stroke="#CBD5E1" strokeWidth="2" />
                     {/* Top Right Line */}
                     <path d="M420,180 Q380,220 350,280" fill="none" stroke="#CBD5E1" strokeWidth="2" />
                     {/* Bottom Right Line */}
                     <path d="M450,380 Q400,350 350,320" fill="none" stroke="#CBD5E1" strokeWidth="2" />
                  </svg>

                  {/* Purple Circle Background */}
                  <div className="absolute w-[450px] h-[450px] bg-[#E0D9F7] rounded-full z-0"></div>

                  {/* Decorative Dots */}
                  <div className="absolute top-24 left-1/4 w-4 h-4 bg-novara-400 rounded-full z-0"></div>
                  <div className="absolute bottom-20 right-1/4 w-6 h-6 bg-[#8B5CF6] rounded-full z-0 opacity-80"></div>

                  {/* Main Image - Circular Crop */}
                  <div className="relative z-10 w-[380px] h-[380px] rounded-full overflow-hidden border-8 border-white shadow-2xl shadow-purple-100/50">
                     <img
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Friendly student holding binder"
                        className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                     />
                  </div>

                  {/* Element: Top Left Avatar */}
                  <div className="absolute top-32 left-20 animate-float-delayed z-20">
                     <div className="w-14 h-14 rounded-full border-4 border-white shadow-lg overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Student" className="w-full h-full object-cover" />
                     </div>
                  </div>

                  {/* Element: Top Right Avatar */}
                  <div className="absolute top-20 right-20 animate-float z-20">
                     <div className="w-16 h-16 rounded-full border-4 border-white shadow-lg overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Student" className="w-full h-full object-cover" />
                     </div>
                  </div>

                  {/* Element: Chat Bubbles */}
                  <div className="absolute bottom-32 left-10 animate-float z-20 flex flex-col gap-2">
                     <div className="bg-novara-200 text-novara-800 p-2 rounded-2xl rounded-bl-none shadow-md w-12 h-10 flex items-center justify-center">
                        <span className="flex gap-1"><span className="w-1 h-1 bg-current rounded-full"></span><span className="w-1 h-1 bg-current rounded-full"></span><span className="w-1 h-1 bg-current rounded-full"></span></span>
                     </div>
                     <div className="bg-[#6366F1] text-white p-2 rounded-2xl rounded-tl-none shadow-lg w-14 h-11 flex items-center justify-center translate-x-4">
                        <span className="flex gap-1"><span className="w-1.5 h-1.5 bg-white rounded-full"></span><span className="w-1.5 h-1.5 bg-white rounded-full"></span><span className="w-1.5 h-1.5 bg-white rounded-full"></span></span>
                     </div>
                  </div>

                  {/* Element: Video Player UI */}
                  <div className="absolute bottom-40 -right-4 animate-float-delayed z-20">
                     <div className="bg-[#334155] text-white p-2 rounded-lg shadow-xl flex items-center gap-2 w-32 border-2 border-white">
                        <div className="w-full h-1 bg-slate-500 rounded-full overflow-hidden">
                           <div className="w-1/2 h-full bg-white"></div>
                        </div>
                        <Play size={10} fill="currentColor" />
                     </div>
                     {/* Cursor */}
                     <div className="absolute -bottom-4 -right-2 text-white drop-shadow-md">
                        <MousePointer2 size={24} fill="#F1F5F9" className="text-slate-400 rotate-[-15deg]" />
                     </div>
                  </div>

               </div>
            </div>

            {/* --- RIGHT SIDE: LOGIN FORM --- */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
               <div className="w-full max-w-md bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-50 p-8 md:p-12 relative overflow-hidden">

                  {/* Corner Logo inside Card */}
                  <div className="absolute top-8 right-8">
                     <div className="w-8 h-8 text-novara-600 opacity-80">
                        <Logo className="w-full h-full" />
                     </div>
                  </div>

                  <div className="relative z-10">
                     <div className="mb-10">
                        <div className="flex items-center gap-2 mb-2">
                           <h1 className="text-3xl font-bold text-slate-900">Welcome back</h1>
                           <span className="text-3xl animate-wave origin-bottom-right inline-block">👋</span>
                        </div>
                        <p className="text-slate-500 font-medium">Log in your account</p>
                     </div>

                     <form onSubmit={handleLogin} className="space-y-6">
                        {(localError || error) && (
                           <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm font-medium border border-red-100 flex items-center gap-2 animate-fade-in">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                              {localError || error}
                           </div>
                        )}
                        {/* Email Input */}
                        <div className="space-y-2">
                           <div className="relative group">
                              <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-novara-500 transition-colors" />
                              <input
                                 type="email"
                                 placeholder="What is your e-mail?"
                                 className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500/50 focus:border-novara-500 focus:bg-white transition-all placeholder:text-slate-400 text-slate-900 font-medium"
                                 value={formData.email}
                                 onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                 required
                              />
                           </div>
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2">
                           <div className="relative group">
                              <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-novara-500 transition-colors" />
                              <input
                                 type={showPassword ? "text" : "password"}
                                 placeholder="Enter your password"
                                 className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500/50 focus:border-novara-500 focus:bg-white transition-all placeholder:text-slate-400 text-slate-900 font-medium"
                                 value={formData.password}
                                 onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                 required
                              />
                              <button
                                 type="button"
                                 onClick={() => setShowPassword(!showPassword)}
                                 className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1"
                              >
                                 {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                              </button>
                           </div>
                        </div>

                        {/* Remember & Forgot */}
                        <div className="flex items-center justify-between pt-1">
                           <label className="flex items-center gap-2.5 cursor-pointer group">
                              <div className="relative flex items-center">
                                 <input
                                    type="checkbox"
                                    className="peer sr-only"
                                    checked={formData.rememberMe}
                                    onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                                 />
                                 <div className="w-5 h-5 border-2 border-slate-300 rounded bg-white peer-checked:bg-novara-500 peer-checked:border-novara-500 transition-all"></div>
                                 <Check size={12} className="absolute left-0.5 top-0.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                              </div>
                              <span className="text-sm font-medium text-slate-500 group-hover:text-slate-700 select-none">Remember me</span>
                           </label>
                           <button
                              type="button"
                              onClick={() => navigate('/forgot-password')}
                              className="text-sm font-bold text-novara-300 hover:text-novara-500 transition-colors"
                           >
                              Forgot password?
                           </button>
                        </div>

                        {/* Submit Button */}
                        <Button
                           type="submit"
                           size="lg"
                           className="w-full py-4 text-lg rounded-2xl bg-novara-500 hover:bg-novara-600 shadow-xl shadow-novara-500/20 font-bold tracking-wide mt-2"
                           disabled={isLoading}
                        >
                           {isLoading ? 'Logging in...' : 'Continue'}
                        </Button>
                     </form>

                     {/* Social Login Divider */}
                     <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                           <div className="w-full border-t border-slate-100"></div>
                        </div>
                        <div className="relative flex justify-center text-xs text-slate-400 font-medium">
                           <span className="px-4 bg-white">Or sign in with</span>
                        </div>
                     </div>

                     {/* Social Buttons */}
                     <div className="flex justify-center gap-6">
                        {[
                           { icon: <GoogleIcon className="w-6 h-6" />, label: "Google" },
                           { icon: <LinkedInIcon className="w-6 h-6" />, label: "LinkedIn" },
                           { icon: <AppleIcon className="w-6 h-6" />, label: "Apple" }
                        ].map((social, i) => (
                           <button
                              key={i}
                              className="w-14 h-14 rounded-full bg-novara-500 text-white flex items-center justify-center hover:bg-novara-600 hover:scale-110 transition-all duration-300 shadow-lg shadow-novara-500/20 border-2 border-white ring-2 ring-transparent hover:ring-novara-100"
                              title={social.label}
                           >
                              {social.icon}
                           </button>
                        ))}
                     </div>

                     <div className="text-center mt-10 text-sm font-medium">
                        <span className="text-slate-500">Don't have an account? </span>
                        <button onClick={() => navigate('/signup')} className="font-bold text-novara-300 hover:text-novara-500 hover:underline transition-colors">
                           Sign up
                        </button>
                     </div>
                  </div>
               </div>
            </div>

         </div>
      </div>
   );
};