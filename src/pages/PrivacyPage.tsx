import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Logo } from '../components/ui/Logo';

export const PrivacyPage: React.FC = () => {
   const navigate = useNavigate();

   return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-600">
         <nav className="bg-white border-b border-slate-200 sticky top-0 z-30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
               <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
                  <div className="w-8 h-8 flex items-center justify-center text-novara-600">
                     <Logo className="w-full h-full" />
                  </div>
                  <span className="text-xl font-bold text-slate-900 tracking-tight">NOVARA</span>
               </div>
               <Button variant="ghost" icon={<ArrowLeft size={18} />} onClick={() => navigate(-1)}>Back</Button>
            </div>
         </nav>

         <main className="max-w-4xl mx-auto px-4 py-12">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
               <div className="mb-8 border-b border-slate-100 pb-8">
                  <div className="flex items-center gap-3 mb-4 text-novara-600">
                     <Shield size={32} />
                     <span className="font-bold uppercase tracking-wider text-sm">Legal</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Privacy Policy</h1>
                  <p className="text-slate-500">Last updated: October 24, 2024</p>
               </div>

               <div className="space-y-8 text-lg leading-relaxed">
                  <section>
                     <h2 className="text-xl font-bold text-slate-900 mb-3">1. Information We Collect</h2>
                     <p>We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us. This information may include: name, email, phone number, postal address, profile picture, payment method, items requested (for delivery services), delivery notes, and other information you choose to provide.</p>
                  </section>

                  <section>
                     <h2 className="text-xl font-bold text-slate-900 mb-3">2. How We Use Your Information</h2>
                     <p>We use the information we collect to provide, maintain, and improve our services, such as to: administer your account, process payments, provide customer support, and communicate with you about products, services, offers, promotions, and events.</p>
                  </section>

                  <section>
                     <h2 className="text-xl font-bold text-slate-900 mb-3">3. Sharing of Information</h2>
                     <p>We may share the information we collect about you as described in this Statement or as described at the time of collection or sharing, including with third party vendors, consultants and other service providers who need access to such information to carry out work on our behalf.</p>
                  </section>

                  <section>
                     <h2 className="text-xl font-bold text-slate-900 mb-3">4. Security</h2>
                     <p>We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.</p>
                  </section>

                  <section>
                     <h2 className="text-xl font-bold text-slate-900 mb-3">5. Cookies</h2>
                     <p>Most web browsers are set to accept cookies by default. If you prefer, you can usually choose to set your browser to remove or reject browser cookies. Please note that if you choose to remove or reject cookies, this could affect the availability and functionality of our Services.</p>
                  </section>
               </div>
            </div>
         </main>
      </div>
   );
};