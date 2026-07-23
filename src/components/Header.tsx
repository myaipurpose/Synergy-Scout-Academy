/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MODULES } from '../constants.ts';
import { Sun, Moon, Award } from 'lucide-react';

interface HeaderProps {
  activeModuleId: number;
  viewedCount: number;
  completedCount: number;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onMenuToggle: () => void;
  onSelectModule: (id: number) => void;
}

export default function Header({ 
  activeModuleId, 
  viewedCount, 
  completedCount, 
  isDarkMode, 
  onToggleDarkMode,
  onMenuToggle,
  onSelectModule
}: HeaderProps) {
  const total = MODULES.length;
  
  // Logic: Completed = 1 unit, Current = 0.5 unit, else 0
  // But wait, the user said: "Completed modules = 100% of that segment. Current module = 50% of that segment. Locked = 0%."
  // Since we have no "locked", we'll just use completed vs active.
  const progressPercent = activeModuleId === -1 
    ? (completedCount / total) * 100
    : activeModuleId === -2
    ? (completedCount / total) * 100
    : activeModuleId === -3
    ? (completedCount / total) * 100
    : activeModuleId === -4
    ? (completedCount / total) * 100
    : activeModuleId === -5
    ? (completedCount / total) * 100
    : activeModuleId === -6
    ? (completedCount / total) * 100
    : ((completedCount * 1 + 0.5) / total) * 100;

  return (
    <header id="top-bar" className="h-16 bg-white dark:bg-[#0f172a] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20 shadow-sm">
      <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
        <button 
          id="mobile-menu-btn"
          onClick={onMenuToggle}
          className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg no-print"
          aria-label="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m4 6h16"></path></svg>
        </button>

        <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
          <span className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-200 uppercase tracking-widest whitespace-nowrap">
            {activeModuleId === -1 ? 'Master Cheat Sheet' : activeModuleId === -2 ? 'Final Assessment' : activeModuleId === -3 ? 'Tech Glossary' : activeModuleId === -4 ? 'Progress Dashboard' : activeModuleId === -5 ? 'Practice Scenarios' : activeModuleId === -6 ? 'Cheat Sheet Generator' : `Module ${activeModuleId + 1} of ${total}`}
          </span>
          <div id="progress-container" className="flex items-center gap-2">
            <div className="w-24 md:w-48 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div 
                id="progress-bar"
                className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-500"
                style={{ width: `${Math.min(100, progressPercent)}%` }}
              />
            </div>
            <span id="progress-text" className="text-xs md:text-sm font-bold text-blue-600 dark:text-blue-400 whitespace-nowrap">
              {Math.round(progressPercent)}%
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4 no-print">
        <button
          onClick={() => onSelectModule(-1)}
          className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${
            activeModuleId === -1 
              ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700' 
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          Master Cheat Sheet
        </button>
        <button
          onClick={onToggleDarkMode}
          className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg outline-none transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
}
