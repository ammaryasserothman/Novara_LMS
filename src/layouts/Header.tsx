import React from 'react';
import { Bell, Search, Menu, ChevronRight } from 'lucide-react';
import { User } from '../types';
import { useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../utils/cn';

interface HeaderProps {
  user: User;
  onMenuClick: () => void;
  scrolled?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ user, onMenuClick, scrolled }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Smart Breadcrumbs Generator
  const pathSegments = location.pathname.split('/').filter(Boolean);

  const getBreadcrumbLabel = (segment: string) => {
    // Check if segment is likely an ID (starts with 'c' followed by numbers, or typical uuid lengths)
    if ((segment.startsWith('c') && !isNaN(Number(segment.substring(1)))) || segment.length > 15) {
      return "Details";
    }
    return segment.replace('-', ' ');
  };

  return (
    <header className={cn(
      "h-20 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 transition-all duration-300",
      scrolled ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200" : "bg-transparent"
    )}>
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden focus:outline-none focus:ring-2 focus:ring-novara-500"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        {/* Breadcrumbs (Desktop) */}
        <div className="hidden lg:flex items-center gap-2 text-sm text-slate-500">
          <span className="hover:text-novara-600 cursor-pointer transition-colors" onClick={() => navigate('/dashboard')}>Novara</span>
          {pathSegments.map((segment, index) => {
            const path = `/${pathSegments.slice(0, index + 1).join('/')}`;
            const isLast = index === pathSegments.length - 1;

            return (
              <React.Fragment key={index}>
                <ChevronRight size={14} className="text-slate-400" />
                <span
                  onClick={() => !isLast && navigate(path)}
                  className={cn(
                    "capitalize",
                    isLast ? "font-semibold text-slate-800 cursor-default" : "hover:text-novara-600 cursor-pointer transition-colors"
                  )}
                >
                  {getBreadcrumbLabel(segment)}
                </span>
              </React.Fragment>
            );
          })}
        </div>

        {/* Search Bar - Responsive */}
        <div className="flex-1 max-w-md ml-4 lg:ml-8 relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-novara-500 transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search courses..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-novara-100 focus:border-novara-400 transition-all shadow-sm group-hover:border-slate-300"
          />
          <div className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 items-center gap-1">
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-bold text-slate-400 bg-slate-100 border border-slate-200 rounded-md">⌘K</kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 lg:gap-6">
        <button className="relative p-2.5 text-slate-500 hover:text-novara-600 hover:bg-novara-50 rounded-full transition-all duration-200">
          <Bell size={20} />
          <span className="absolute top-2.5 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
        </button>

        <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>

        <button onClick={() => navigate('/profile')} className="flex items-center gap-3 group focus:outline-none">
          <div className="hidden md:block text-right">
            <div className="text-sm font-semibold text-slate-800 group-hover:text-novara-600 transition-colors">{user.name}</div>
            <div className="text-xs text-slate-500 capitalize">{user.role}</div>
          </div>
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-full border-2 border-white shadow-md object-cover group-hover:ring-2 group-hover:ring-novara-400 transition-all"
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
        </button>
      </div>
    </header>
  );
};