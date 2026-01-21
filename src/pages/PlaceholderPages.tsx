import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/Button'; // Added Button import
import { CheckCircle, BarChart, Shield, Zap, Users, Globe, Mail, Briefcase, Award, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

// --- Shared Layout Wrapper ---
const PageLayout: React.FC<{ title: string; subtitle: string; children: React.ReactNode }> = ({ title, subtitle, children }) => (
    <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <main className="flex-grow pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
            <div className="text-center mb-16 animate-fade-in">
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{title}</h1>
                <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">{subtitle}</p>
            </div>
            {children}
        </main>
        <Footer />
    </div>
);

// --- 1. Features Page ---
export const FeaturesPage = () => (
    <PageLayout title="Powerful Features for Modern Learning" subtitle="Everything you need to create, manage, and scale your educational programs.">
        <div className="grid md:grid-cols-3 gap-8">
            {[
                { icon: <Zap className="text-amber-500" />, title: "Instant Course Creation", desc: "Drag-and-drop builder to launch courses in minutes, not months." },
                { icon: <Users className="text-blue-500" />, title: "Collaborative Learning", desc: "Built-in discussion forums, group projects, and peer reviews." },
                { icon: <BarChart className="text-green-500" />, title: "Advanced Analytics", desc: "Track every click, quiz score, and engagement metric in real-time." },
                { icon: <Globe className="text-purple-500" />, title: "Multi-Language Support", desc: "Localize your content automatically for a global audience." },
                { icon: <Shield className="text-red-500" />, title: "Enterprise Security", desc: "Role-based access control and SSO integration out of the box." },
                { icon: <CheckCircle className="text-teal-500" />, title: "Certified assessments", desc: "Robust testing engine with automated proctoring options." }
            ].map((f, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                    <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        {React.cloneElement(f.icon as React.ReactElement, { size: 28 })}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
            ))}
        </div>
    </PageLayout>
);

// --- 2. Analytics Page ---
export const AnalyticsPage = () => (
    <PageLayout title="Data-Driven Insights" subtitle="Make informed decisions with our comprehensive analytics suite.">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
                <div className="flex items-end gap-4 mb-8">
                    <div className="w-full bg-slate-100 h-64 rounded-xl flex items-end justify-around p-4 overflow-hidden relative">
                        {/* Mock Chart Bars */}
                        {[40, 70, 50, 90, 60, 80].map((h, i) => (
                            <div key={i} className="w-8 bg-novara-500 rounded-t-lg transition-all duration-1000" style={{ height: `${h}% `, opacity: 0.5 + (i * 0.1) }}></div>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                        <div className="text-3xl font-bold text-slate-900">98%</div>
                        <div className="text-xs text-slate-500 font-bold uppercase">Engagement</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-slate-900">15k</div>
                        <div className="text-xs text-slate-500 font-bold uppercase">Active Users</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-slate-900">4.9</div>
                        <div className="text-xs text-slate-500 font-bold uppercase">Satisfaction</div>
                    </div>
                </div>
            </div>
            <div className="space-y-8">
                {[
                    { title: "Student Performance Tracking", desc: "Identify at-risk students early with predictive modeling." },
                    { title: "Course ROI Analysis", desc: "Measure the business impact of your training programs." },
                    { title: "Custom Report Builder", desc: "Drag and drop data points to create the exact reports you need." }
                ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-novara-100 flex items-center justify-center text-novara-600 font-bold shrink-0">
                            {i + 1}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                            <p className="text-slate-500">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </PageLayout>
);

// --- 3. Integrations Page ---
export const IntegrationsPage = () => (
    <PageLayout title="Connect with Your Favorite Tools" subtitle="Seamlessly integrate with the software your team already uses.">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Slack', 'Zoom', 'Salesforce', 'HubSpot', 'Google Drive', 'Microsoft Teams', 'Zapier', 'Notion'].map((tool, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-4 hover:border-novara-200 transition-colors cursor-pointer group">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-xl font-bold text-slate-400 group-hover:bg-novara-50 group-hover:text-novara-600 transition-all">
                        {tool[0]}
                    </div>
                    <span className="font-bold text-slate-700">{tool}</span>
                </div>
            ))}
        </div>
        <div className="mt-16 bg-novara-900 rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">Don't see what you need?</h3>
                <p className="mb-8 text-novara-100">Our robust API allows you to build custom integrations in minutes.</p>
                <button className="bg-white text-novara-900 px-8 py-3 rounded-xl font-bold hover:bg-novara-50 transition-colors">View API Docs</button>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        </div>
    </PageLayout>
);

// --- 4. Security Page ---
export const SecurityPage = () => (
    <PageLayout title="Enterprise-Grade Security" subtitle="Your data privacy and security are our top priorities.">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
                { title: "SOC 2 Type II", desc: "Independently audited and verified for security compliance." },
                { title: "GDPR Compliant", desc: "Full data sovereignty and privacy controls for EU customers." },
                { title: "End-to-End Encryption", desc: "Data is encrypted at rest and in transit using industry standards." }
            ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
                    <Shield className="w-12 h-12 text-novara-600 mx-auto mb-6" />
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                    <p className="text-slate-500">{item.desc}</p>
                </div>
            ))}
        </div>
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">99.99% Uptime Guarantee</h3>
                    <p className="text-slate-500 leading-relaxed mb-6">
                        Our infrastructure is built on a distributed, redundant mesh of global servers ensuring your learning platform is always available when you need it.
                    </p>
                    <ul className="space-y-2">
                        {['Real-time status monitoring', 'DDoS protection', 'Hourly backups'].map(li => (
                            <li key={li} className="flex items-center gap-2 text-slate-700 font-medium">
                                <CheckCircle size={18} className="text-green-500" /> {li}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="h-48 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100">
                    <span className="text-4xl font-mono font-bold text-green-500">All Systems Operational</span>
                </div>
            </div>
        </div>
    </PageLayout>
);

// --- 5. About Page ---
export const AboutPage = () => (
    <PageLayout title="About Us" subtitle="Learn about our mission to transform education.">
        <div className="h-64 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-slate-400 mb-12">
            Content Coming Soon
        </div>
    </PageLayout>
);

// --- 6. Careers Page ---
export const CareersPage = () => (
    <PageLayout title="Join Our World-Class Team" subtitle="Build the future of learning with us. We're hiring across all roles.">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
                { count: "50+", label: "Employees" },
                { count: "12", label: "Countries" },
                { count: "$20M", label: "In Funding" }
            ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                    <div className="text-3xl font-bold text-novara-600 mb-1">{stat.count}</div>
                    <div className="text-slate-500 font-medium">{stat.label}</div>
                </div>
            ))}
        </div>

        <div className="mb-16">
            <div className="bg-novara-50 rounded-2xl p-8 md:p-12 text-center border border-novara-100">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Life at Novara</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        { icon: <Globe size={24} />, text: "Remote-First", sub: "Work from anywhere in the world." },
                        { icon: <Briefcase size={24} />, text: "Competitive Pay", sub: "Top-tier salary & equity packages." },
                        { icon: <Award size={24} />, text: "Growth Budget", sub: "$2,000/yr for your learning." },
                    ].map((b, i) => (
                        <div key={i} className="bg-white p-6 rounded-xl shadow-sm flex flex-col items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-novara-100 text-novara-600 flex items-center justify-center mb-1">{b.icon}</div>
                            <div>
                                <div className="font-bold text-slate-900">{b.text}</div>
                                <div className="text-xs text-slate-500">{b.sub}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <h3 className="text-2xl font-bold text-slate-900 mb-8 pl-2 border-l-4 border-novara-500">Open Positions</h3>
        <div className="space-y-4">
            {[
                { role: 'Senior React Engineer', dept: 'Engineering', loc: 'Remote (US/EU)' },
                { role: 'Product Designer', dept: 'Design', loc: 'Remote (Global)' },
                { role: 'Customer Success Manager', dept: 'Sales', loc: 'London, UK' },
                { role: 'DevOps Specialist', dept: 'Engineering', loc: 'Remote (US)' }
            ].map((job, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between hover:border-novara-300 hover:shadow-md transition-all cursor-pointer group gap-4">
                    <div>
                        <h4 className="font-bold text-slate-900 text-lg group-hover:text-novara-600 transition-colors">{job.role}</h4>
                        <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                            <span className="font-medium bg-slate-100 px-2 py-0.5 rounded text-slate-600">{job.dept}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1"><MapPin size={12} /> {job.loc}</span>
                        </div>
                    </div>
                    <button className="text-novara-600 font-bold text-sm px-6 py-2.5 bg-novara-50 rounded-lg group-hover:bg-novara-600 group-hover:text-white transition-all whitespace-nowrap">
                        View Role
                    </button>
                </div>
            ))}
        </div>
    </PageLayout>
);

// --- 7. Customers Page ---
export const CustomersPage = () => (
    <PageLayout title="Trusted by Industry Leaders" subtitle="From startups to Fortune 500s, organizations rely on Novara to train their workforce.">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {['Acme Corp', 'Global Dynamics', 'Interstellar', 'Nebula Inc', 'Cyberdyne', 'Massive Dynamic', 'Initech', 'Umbrella Corp'].map((logo, i) => (
                <div key={i} className="flex items-center justify-center font-bold text-2xl text-slate-400 border border-slate-200 bg-white rounded-xl h-32 hover:border-novara-300 hover:text-novara-600 hover:shadow-lg transition-all duration-300">
                    {logo}
                </div>
            ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-20">
            <div className="bg-novara-900 rounded-3xl p-10 text-white relative overflow-hidden flex flex-col justify-center min-h-[400px]">
                <div className="relative z-10">
                    <div className="text-6xl text-novara-500 mb-6 font-serif opacity-50">"</div>
                    <p className="text-2xl font-light leading-relaxed mb-8">
                        Novara transformed our onboarding process. What used to take 3 weeks now takes 3 days. The ROI was immediate and undeniable.
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/20 rounded-full"></div>
                        <div>
                            <div className="font-bold">Sarah Connor</div>
                            <div className="text-xs font-bold text-novara-200 uppercase">CTO, Cyberdyne</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-xl flex flex-col justify-center min-h-[400px]">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Customer Success Stories</h3>
                <div className="space-y-6">
                    {[
                        { company: "Initech", result: "Saved $2.5M in compliance training costs" },
                        { company: "Massive Dynamic", result: "Increased employee retention by 40%" },
                        { company: "Acme Corp", result: "Reduced time-to-competency by 65%" }
                    ].map((story, i) => (
                        <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <div className="font-bold text-slate-900 mb-1">{story.company}</div>
                            <div className="text-sm text-novara-600 font-bold">{story.result}</div>
                        </div>
                    ))}
                </div>
                <Button variant="outline" className="mt-8 self-start">Read Case Studies</Button>
            </div>
        </div>
    </PageLayout>
);

// --- 8. Contact Page ---
export const ContactPage = () => (
    <PageLayout title="Get in Touch" subtitle="Have questions? We'd love to hear from you.">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

            {/* Contact Form */}
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Send us a message</h3>
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-2 gap-5">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">First Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-novara-500 focus:outline-none transition-all" placeholder="John" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">Last Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-novara-500 focus:outline-none transition-all" placeholder="Doe" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Work Email</label>
                        <input type="email" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-novara-500 focus:outline-none transition-all" placeholder="name@company.com" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Subject</label>
                        <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-novara-500 focus:outline-none transition-all">
                            <option>General Inquiry</option>
                            <option>Sales & Pricing</option>
                            <option>Partnership</option>
                            <option>Technical Support</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Message</label>
                        <textarea className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-novara-500 focus:outline-none transition-all min-h-[150px]" placeholder="How can we help?"></textarea>
                    </div>
                    <button className="w-full bg-novara-600 text-white font-bold py-4 rounded-xl hover:bg-novara-700 transition-all shadow-lg shadow-novara-500/20 transform hover:-translate-y-1">
                        Send Message
                    </button>
                </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-10 py-8 lg:pl-12">
                <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Contact Information</h3>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-novara-100 flex items-center justify-center text-novara-600 shrink-0">
                                <Mail size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900">Email</h4>
                                <p className="text-slate-500 mb-1">Our friendly team is here to help.</p>
                                <a href="mailto:hello@novara.com" className="text-novara-600 font-bold hover:underline">hello@novara.com</a>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-novara-100 flex items-center justify-center text-novara-600 shrink-0">
                                <Briefcase size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900">Office</h4>
                                <p className="text-slate-500 mb-1">Come say hello at our HQ.</p>
                                <address className="not-italic text-slate-700 font-medium">
                                    123 Innovation Drive, Suite 400<br />
                                    San Francisco, CA 94105
                                </address>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Follow Us</h3>
                    <div className="flex gap-4">
                        {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                            <a key={i} href="#" className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-novara-600 hover:border-novara-300 transition-all">
                                <Icon size={20} />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <h4 className="font-bold text-lg mb-2">Join our Newsletter</h4>
                        <p className="text-slate-400 text-sm mb-4">Get the latest updates directly to your inbox.</p>
                        <div className="flex gap-2">
                            <input type="email" placeholder="Your email" className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none w-full" />
                            <button className="bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-100 transition-colors">Join</button>
                        </div>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-novara-500/30 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                </div>
            </div>
        </div>
    </PageLayout>
);
