import React from 'react';
import { LayoutDashboard, FileText, Settings, LogOut, Sun, Moon, Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onNewInvoice: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isDarkMode, 
  toggleTheme, 
  activeTab, 
  setActiveTab,
  onNewInvoice
}) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'invoices', icon: FileText, label: 'Invoices' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="w-full lg:w-64 lg:h-full bg-white dark:bg-[#1E2139] border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-row lg:flex-col items-center lg:items-stretch transition-colors duration-300 z-10">
      <div className="p-4 lg:p-6 flex items-center gap-3">
        <div className="w-8 h-8 lg:w-10 lg:h-10 bg-indigo-600 rounded-lg lg:rounded-xl flex items-center justify-center">
          <FileText className="text-white w-5 h-5 lg:w-6 lg:h-6" />
        </div>
        <span className="text-lg lg:text-xl font-bold dark:text-white">BillStack</span>
      </div>

      <div className="px-2 lg:px-4 flex lg:block">
        <button
          onClick={onNewInvoice}
          className="hidden md:flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 lg:px-0 lg:w-full py-2 lg:py-3 rounded-lg font-medium transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus size={20} />
          <span className="hidden lg:inline">New Invoice</span>
        </button>
        {/* Mobile New Invoice Button */}
        <button
          onClick={onNewInvoice}
          className="md:hidden flex items-center justify-center bg-indigo-600 text-white p-2 rounded-lg"
          aria-label="New Invoice"
        >
          <Plus size={20} />
        </button>
      </div>

      <nav className="flex-1 flex lg:block px-2 lg:px-4 space-x-1 lg:space-x-0 lg:space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg transition-all ${
              activeTab === item.id 
                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-semibold' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <item.icon size={20} />
            <span className="hidden md:inline">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-2 lg:p-4 border-l lg:border-l-0 lg:border-t border-slate-200 dark:border-slate-800 flex lg:flex-col gap-2 lg:space-y-4">
        <button
          onClick={toggleTheme}
          className="p-2 lg:px-4 lg:py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-all flex items-center gap-3"
          aria-label="Toggle theme"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          <span className="hidden lg:inline">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        <button 
          className="p-2 lg:px-4 lg:py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-all flex items-center gap-3"
          aria-label="Logout"
        >
          <LogOut size={20} />
          <span className="hidden lg:inline">Logout</span>
        </button>
      </div>
    </aside>
  );
};
