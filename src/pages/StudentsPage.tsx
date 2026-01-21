import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Search, Mail, Filter, MoreHorizontal } from 'lucide-react';

const MOCK_STUDENTS = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', course: 'Advanced React', progress: 45, status: 'Active' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', course: 'UI Design', progress: 88, status: 'Active' },
    { id: 3, name: 'Charlie Kim', email: 'charlie@example.com', course: 'Next.js 14', progress: 12, status: 'Inactive' },
    { id: 4, name: 'Diana Prince', email: 'diana@example.com', course: 'TypeScript Mastery', progress: 100, status: 'Completed' },
    { id: 5, name: 'Ethan Hunt', email: 'ethan@example.com', course: 'Advanced React', progress: 5, status: 'Active' },
];

export const StudentsPage: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Student Directory</h1>
                    <p className="text-slate-500 mt-2">Manage your student base and track progress.</p>
                </div>
                <Button variant="outline" icon={<Mail size={18} />}>Message All</Button>
            </div>

            <div className="grid gap-6">
                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search students by name or email..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-novara-500"
                        />
                    </div>
                    <Button variant="secondary" icon={<Filter size={18} className="text-novara-600" />}>Filter</Button>
                </div>

                <Card padding="none" className="overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                                <th className="px-6 py-4 font-semibold">Student Name</th>
                                <th className="px-6 py-4 font-semibold">Current Course</th>
                                <th className="px-6 py-4 font-semibold">Progress</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {MOCK_STUDENTS.map((student) => (
                                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                                                {student.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-900">{student.name}</div>
                                                <div className="text-xs text-slate-400">{student.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">
                                        {student.course}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 bg-slate-100 rounded-full h-1.5">
                                                <div className="bg-novara-500 h-1.5 rounded-full" style={{ width: `${student.progress}%` }}></div>
                                            </div>
                                            <span className="text-xs font-medium text-slate-500">{student.progress}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${student.status === 'Active' ? 'bg-green-50 text-green-700 border-green-100' :
                                            student.status === 'Completed' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                                'bg-slate-100 text-slate-600 border-slate-200'
                                            }`}>
                                            {student.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>
            </div>
        </div>
    );
};
