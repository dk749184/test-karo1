// ============================================
// SIDEBAR COMPONENT - MOBILE FRIENDLY
// Desktop: Fixed left sidebar (collapsible)
// Mobile: Top bar + Bottom navigation bar
// ============================================

import { cn } from '../../utils/cn';
import { useAuth } from '../../context/AuthContext';
import {
  Brain,
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  BarChart3,
  Settings,
  LogOut,
  Users,
  FileText,
  PlusCircle,
  ChevronLeft,
  ChevronRight,
  Mail,
  Building2,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ currentPage, onPageChange, isCollapsed, onToggleCollapse }: SidebarProps) {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';
  const isInstitute = user?.role === 'institute';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const studentMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'exams', label: 'Exams', icon: BookOpen },
    { id: 'my-results', label: 'Results', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const adminMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'manage-exams', label: 'Manage Exams', icon: ClipboardList },
    { id: 'create-exam', label: 'Create Exam', icon: PlusCircle },
    { id: 'ai-questions', label: 'AI Questions', icon: Brain },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'institutes', label: 'Institutes', icon: Building2 },
    { id: 'results', label: 'Results', icon: BarChart3 },
    { id: 'email-logs', label: 'Email Logs', icon: Mail },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const instituteMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Building2 },
    { id: 'institute-students', label: 'Students', icon: Users },
    { id: 'institute-results', label: 'Results', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const menuItems = isAdmin ? adminMenuItems : isInstitute ? instituteMenuItems : studentMenuItems;
  const mobileNavItems = menuItems.slice(0, 4);

  const handlePageChange = (page: string) => {
    onPageChange(page);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* ===== DESKTOP SIDEBAR (md and above) ===== */}
      <aside className={cn(
        'fixed left-0 top-0 h-full bg-gray-900 text-white transition-all duration-300 z-40 hidden md:flex flex-col',
        isCollapsed ? 'w-20' : 'w-64'
      )}>
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800 flex-shrink-0">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <Brain className="w-8 h-8 text-indigo-400" />
              <span className="font-bold text-lg">Test Karo</span>
            </div>
          )}
          {isCollapsed && <Brain className="w-8 h-8 text-indigo-400 mx-auto" />}
          <button onClick={onToggleCollapse} className="p-2 rounded-lg hover:bg-gray-800 transition-colors ml-auto">
            {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        <div className={cn('p-4 border-b border-gray-800 flex-shrink-0', isCollapsed && 'flex justify-center')}>
          <div className={cn('flex items-center gap-3', isCollapsed && 'justify-center')}>
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold flex-shrink-0">
              {user?.name?.charAt(0) || 'U'}
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden">
                <p className="font-medium truncate text-sm">{user?.name}</p>
                <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
              </div>
            )}
          </div>
        </div>

        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handlePageChange(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm',
                  isActive ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800',
                  isCollapsed && 'justify-center px-2'
                )}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-gray-800 flex-shrink-0">
          <button
            onClick={logout}
            className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-all text-sm', isCollapsed && 'justify-center px-2')}
          >
            <LogOut className="w-5 h-5" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ===== MOBILE TOP BAR ===== */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-gray-900 text-white z-40 flex items-center justify-between px-4 shadow-lg">
        <div className="flex items-center gap-2">
          <Brain className="w-6 h-6 text-indigo-400" />
          <span className="font-bold text-base">🎯 Test Karo</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-sm">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <button onClick={() => setMobileMenuOpen(true)} className="p-2 rounded-lg hover:bg-gray-800">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ===== MOBILE BOTTOM NAV ===== */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-gray-900 text-white z-40 border-t border-gray-700">
        <div className="flex items-center justify-around">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handlePageChange(item.id)}
                className={cn(
                  'flex flex-col items-center gap-0.5 py-2 px-2 flex-1 transition-all',
                  isActive ? 'text-indigo-400' : 'text-gray-500'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] leading-tight">{item.label}</span>
              </button>
            );
          })}
          {menuItems.length > 4 && (
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="flex flex-col items-center gap-0.5 py-2 px-2 flex-1 text-gray-500"
            >
              <Menu className="w-5 h-5" />
              <span className="text-[10px] leading-tight">More</span>
            </button>
          )}
        </div>
      </nav>

      {/* ===== MOBILE DRAWER MENU ===== */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative ml-auto w-72 h-full bg-gray-900 text-white flex flex-col shadow-2xl">
            <div className="h-14 flex items-center justify-between px-4 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center font-bold">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div>
                  <p className="font-medium text-sm">{user?.name}</p>
                  <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
                </div>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-gray-800">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handlePageChange(item.id)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm',
                      isActive ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    )}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-3 border-t border-gray-800">
              <button
                onClick={() => { logout(); setMobileMenuOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-all text-sm"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
