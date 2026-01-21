import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Logo } from '../components/ui/Logo';

export const TermsPage: React.FC = () => {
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
                     <FileText size={32} />
                     <span className="font-bold uppercase tracking-wider text-sm">Legal</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Terms of Service</h1>
                  <p className="text-slate-500">Last updated: October 24, 2024</p>
               </div>

               <div className="space-y-8 text-lg leading-relaxed">
                  <section>
                     <h2 className="text-xl font-bold text-slate-900 mb-3">1. Acceptance of Terms</h2>
                     <p>By accessing and using the NOVARA LMS platform, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this platform's particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p>
                  </section>

                  <section>
                     <h2 className="text-xl font-bold text-slate-900 mb-3">2. Use of License</h2>
                     <p>Permission is granted to temporarily download one copy of the materials (information or software) on NOVARA's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
                     <ul className="list-disc pl-6 mt-2 space-y-1 text-base">
                        <li>modify or copy the materials;</li>
                        <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                        <li>attempt to decompile or reverse engineer any software contained on NOVARA's website;</li>
                     </ul>
                  </section>

                  <section>
                     <h2 className="text-xl font-bold text-slate-900 mb-3">3. User Accounts</h2>
                     <p>To access certain features of the platform, you must register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.</p>
                  </section>

                  <section>
                     <h2 className="text-xl font-bold text-slate-900 mb-3">4. Intellectual Property</h2>
                     <p>The Service and its original content, features, and functionality are and will remain the exclusive property of NOVARA and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.</p>
                  </section>

                  <section>
                     <h2 className="text-xl font-bold text-slate-900 mb-3">5. Termination</h2>
                     <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
                  </section>
               </div>
            </div>
         </main>
      </div>
   );
};