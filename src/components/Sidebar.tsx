/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { X, Search, CheckCircle2, Circle, LayoutDashboard, BookOpen, GraduationCap, FileText, Users, Briefcase, Lock, LogOut } from 'lucide-react';
import { MODULES } from '../constants.ts';

interface SidebarProps {
  activeModuleId: number;
  onSelectModule: (id: number) => void;
  viewedModuleIds?: number[];
  completedModuleIds?: number[];
  quizScores?: Record<number, number>;
  isOpen: boolean;
  onClose: () => void;
  role?: 'admin' | 'learner';
  onLogout?: () => void;
}

export default function Sidebar({ 
  activeModuleId, 
  onSelectModule, 
  completedModuleIds = [],
  isOpen,
  onClose,
  role = 'learner',
  onLogout
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredModules = MODULES.filter(m => 
    m.topic.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Overlay for mobile */}
      <div 
        id="sidebar-overlay"
        className={`fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-30 transition-opacity md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      <aside 
        id="sidebar" 
        className={`absolute left-0 top-0 bottom-0 w-64 bg-transparent flex flex-col z-40 transition-transform duration-300 md:relative md:translate-x-0 ${isOpen ? 'translate-x-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md md:bg-transparent' : '-translate-x-full md:bg-transparent'}`}
      >
        <div className="flex-1 overflow-y-auto font-sans scrollbar-hide py-6 px-4 flex flex-col">
          <div className="flex items-center gap-3 px-4 mb-8">
            <div className="w-8 h-8 rounded-lg bg-[#2B5CE6] flex items-center justify-center text-white font-bold text-xl">S</div>
            <h1 className="text-xl font-bold tracking-tight text-[#1a1f36] dark:text-blue-100">Synergy</h1>
            <button onClick={onClose} className="ml-auto md:hidden p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mb-6">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#f4f7fe] dark:bg-[#1e293b] border-none rounded-xl text-sm text-slate-900 dark:text-slate-100 outline-none transition-all placeholder:text-[#a3aed0] dark:text-slate-300 font-medium"
              />
            </div>
          </div>

          <nav className="flex-1 flex flex-col">
            <ul className="space-y-1">
            {role === 'admin' && (
              <li>
                <button
                  id="sidebar-admin-btn"
                  onClick={() => { onSelectModule(-7); onClose(); }}
                  className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-200 mb-2 ${
                    activeModuleId === -7 ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 font-semibold shadow-sm' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-200'
                  }`}
                >
                  <Briefcase className={`w-5 h-5 ${activeModuleId === -7 ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                  <span className="text-base font-bold">Admin Dashboard</span>
                </button>
              </li>
            )}

            <li>
              <button
                id="sidebar-dashboard-btn"
                onClick={() => { onSelectModule(-4); onClose(); }}
                className={`w-full text-left px-4 py-3.5 rounded-xl flex items-center gap-3 transition-all duration-200 font-medium ${
                  activeModuleId === -4 ? 'bg-[#EAF0FE] text-[#2B5CE6] dark:bg-blue-900/30 dark:text-blue-300' : 'text-[#A3AED0] hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-[#2B5CE6]'
                }`}
              >
                <LayoutDashboard className={`w-5 h-5 ${activeModuleId === -4 ? 'text-[#2B5CE6] dark:text-blue-400' : 'text-[#A3AED0]'}`} />
                <span className="text-[15px]">Dashboard</span>
              </button>
            </li>
            
            <div className="my-4 border-t border-[#f4f7fe] dark:border-slate-800 mx-4" />
            
            <div className="px-4 mb-2 text-xs font-bold uppercase tracking-wider text-[#A3AED0] dark:text-slate-500">Modules</div>

            {filteredModules.map((module) => {
              const isActive = activeModuleId === module.id;
              const isCompleted = completedModuleIds.includes(module.id);
              const isUnlocked = role === 'admin' || module.id === 0 || completedModuleIds.includes(module.id - 1);
              
              return (
                <li key={module.id}>
                  <button
                    disabled={!isUnlocked}
                    id={`nav-module-${module.id}`}
                    onClick={() => { onSelectModule(module.id); onClose(); }}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-start gap-3 transition-all duration-200 font-medium ${
                      isActive 
                        ? 'bg-[#EAF0FE] text-[#2B5CE6] dark:bg-blue-900/20 dark:text-blue-100' 
                        : isUnlocked 
                          ? 'text-[#A3AED0] hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-700 hover:translate-x-1' 
                          : 'cursor-not-allowed opacity-50 text-[#A3AED0]'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {!isUnlocked ? (
                        <Lock className="w-5 h-5 text-[#cbd5e1]" />
                      ) : isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-[#2B5CE6]" />
                      ) : (
                        <Circle className={`w-5 h-5 ${isActive ? 'text-[#2B5CE6]' : 'text-[#cbd5e1]'}`} />
                      )}
                    </div>
                    <div className="flex flex-col flex-1 pb-1">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${
                          isActive ? 'text-[#2B5CE6]' : 'text-[#A3AED0]'
                        }`}>
                          Module {module.id + 1}
                        </span>
                      </div>
                      <span className={`text-[14px] leading-snug truncate w-36 ${isActive ? 'font-semibold' : 'font-medium'}`}>{module.topic}</span>
                    </div>
                  </button>
                </li>
              );
            })}

            {filteredModules.length === 0 && (
              <div className="px-4 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                No modules found matching "{searchQuery}"
              </div>
            )}

            <div className="my-4 border-t border-[#f4f7fe] dark:border-slate-800 mx-4" />
            <div className="px-4 mb-2 text-xs font-bold uppercase tracking-wider text-[#A3AED0] dark:text-slate-500">Resources</div>

            <li>
              <button
                onClick={() => { onSelectModule(-3); onClose(); }}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-200 font-medium ${
                  activeModuleId === -3 ? 'bg-[#EAF0FE] text-[#2B5CE6]' : 'text-[#A3AED0] hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-600'
                }`}
              >
                 <BookOpen className={`w-5 h-5 ${activeModuleId === -3 ? 'text-[#2B5CE6]' : 'text-[#A3AED0]'}`} />
                 <span className="text-[15px]">Tech Glossary</span>
              </button>
            </li>

            <li>
              <button
                id="sidebar-cheatsheets-btn"
                onClick={() => { onSelectModule(-6); onClose(); }}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-200 font-medium ${
                  activeModuleId === -6 ? 'bg-[#EAF0FE] text-[#2B5CE6]' : 'text-[#A3AED0] hover:bg-slate-50 hover:text-slate-600'
                }`}
              >
                <FileText className={`w-5 h-5 ${activeModuleId === -6 ? 'text-[#2B5CE6]' : 'text-[#A3AED0]'}`} />
                <span className="text-[15px]">Cheat Sheets</span>
              </button>
            </li>
            <li>
              <button
                id="sidebar-roleplay-btn"
                onClick={() => { onSelectModule(-5); onClose(); }}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-200 font-medium ${
                  activeModuleId === -5 ? 'bg-[#EAF0FE] text-[#2B5CE6]' : 'text-[#A3AED0] hover:bg-slate-50 hover:text-slate-600'
                }`}
              >
                <Users className={`w-5 h-5 ${activeModuleId === -5 ? 'text-[#2B5CE6]' : 'text-[#A3AED0]'}`} />
                <span className="text-[15px]">Practice Scenarios</span>
              </button>
            </li>
            
            <div className="my-4 border-t border-slate-100 dark:border-slate-800 mx-2" />

            <li>
              <button
                onClick={() => { if(role === 'admin' || completedModuleIds.length >= MODULES.length) { onSelectModule(-2); onClose(); } }}
                disabled={role !== 'admin' && completedModuleIds.length < MODULES.length}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-all duration-200 ${
                  activeModuleId === -2 
                    ? 'bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 font-semibold shadow-sm border border-purple-100 dark:border-purple-800/50' 
                    : (role === 'admin' || completedModuleIds.length >= MODULES.length)
                      ? 'hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-200'
                      : 'cursor-not-allowed opacity-60 text-slate-500'
                }`}
              >
                <div className="flex items-center gap-3">
                  <GraduationCap className={`w-5 h-5 ${activeModuleId === -2 ? 'text-purple-600 dark:text-purple-400' : 'text-purple-500/70'}`} />
                  <span className="text-base">Final Assessment</span>
                </div>
                {role !== 'admin' && completedModuleIds.length < MODULES.length && (
                  <Lock className="w-5 h-5 text-slate-400" />
                )}
              </button>
            </li>
            
            <div className="my-4 border-t border-slate-100 dark:border-slate-800 mx-2" />
            
            <li>
              <button
                onClick={() => { if(onLogout) onLogout(); }}
                className="w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-200 text-[#A3AED0] hover:bg-slate-50 font-medium hover:text-slate-600"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-[15px]">Log out</span>
              </button>
            </li>
          </ul>
          </nav>

        </div>
      </aside>
    </>
  );
}
