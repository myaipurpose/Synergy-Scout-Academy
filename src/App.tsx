/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar.tsx';
import Header from './components/Header.tsx';
import ModuleContent from './components/ModuleContent.tsx';
import QuickReference from './components/QuickReference.tsx';
import ProgressDashboard from './components/ProgressDashboard.tsx';
import ScenarioPracticeBank from './components/ScenarioPracticeBank.tsx';
import CheatSheetGenerator from './components/CheatSheetGenerator.tsx';
import { AdminDashboard } from './components/AdminDashboard.tsx';
import { Login } from './components/Login.tsx';
import { APP_STORAGE_KEY, MODULES } from './constants.ts';
import { UserProgress, AssessmentStats } from './types.ts';
import { auth, db } from './lib/firebase.ts';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export default function App() {
  const [activeModuleId, setActiveModuleId] = useState<number>(-4);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(APP_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          userProfile: parsed.userProfile || null,
          viewedModuleIds: parsed.viewedModuleIds || [0],
          completedModuleIds: parsed.completedModuleIds || [],
          quizScores: parsed.quizScores || {},
          isDarkMode: parsed.isDarkMode || false,
          lastActiveModuleId: parsed.lastActiveModuleId ?? -4,
          assessmentStats: parsed.assessmentStats || {
            bestScore: null,
            attempts: 0,
            passed: false,
            certificateId: null,
            certificateDate: null,
            certificateName: null
          }
        };
      }
    } catch (e) {
      console.error('Failed to parse progress', e);
    }
    return { 
      userProfile: null,
      viewedModuleIds: [0], 
      completedModuleIds: [], 
      quizScores: {}, 
      isDarkMode: false,
      lastActiveModuleId: -4,
      assessmentStats: {
        bestScore: null,
        attempts: 0,
        passed: false,
        certificateId: null,
        certificateDate: null,
        certificateName: null
      }
    };
  });

  // Check localStorage on mount
  useEffect(() => {
    try {
      localStorage.setItem('__test__', '1');
      localStorage.removeItem('__test__');
    } catch (e) {
      setStorageError(true);
    }
    
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setProgress(prev => {
              const newProgress = {
                ...prev,
                userProfile: {
                  email: data.email || user.email!,
                  role: data.role as 'admin'|'learner' || 'learner'
                },
                viewedModuleIds: data.viewedModuleIds || [0],
                completedModuleIds: data.completedModuleIds || [],
                quizScores: data.quizScores || {},
              };
              if (data.assessmentStats) {
                newProgress.assessmentStats = data.assessmentStats;
              }
              return newProgress;
            });
          }
        } catch (err) {
          console.error("Error fetching user data", err);
        }
      } else {
        setProgress(prev => ({ ...prev, userProfile: null }));
      }
      setIsAuthChecking(false);
    });

    // Restore last active module
    if (progress.lastActiveModuleId !== undefined) {
      setActiveModuleId(progress.lastActiveModuleId);
    }
    
    return () => unsubscribe();
  }, []);

  // Save progress to local storage
  useEffect(() => {
    localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(progress));
    
    if (progress.userProfile && auth.currentUser) {
      const syncData = async () => {
        try {
          await setDoc(doc(db, 'users', auth.currentUser!.uid), {
             email: progress.userProfile!.email,
             role: progress.userProfile!.role,
             viewedModuleIds: progress.viewedModuleIds,
             completedModuleIds: progress.completedModuleIds,
             quizScores: progress.quizScores,
             assessmentStats: progress.assessmentStats,
             lastActiveAt: new Date().toISOString()
          }, { merge: true });
        } catch (error) {
          console.error("Failed to sync to firebase:", error);
        }
      };
      syncData();
    }
    
    // Apply theme
    if (progress.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [
    progress.viewedModuleIds,
    progress.completedModuleIds,
    progress.quizScores,
    progress.assessmentStats,
    progress.isDarkMode,
    progress.lastActiveModuleId,
    progress.userProfile
  ]);

  const handleSelectModule = (id: number) => {
    // Basic guards for learner
    if (progress.userProfile?.role !== 'admin') {
      if (id >= 0 && id > 0 && !progress.completedModuleIds.includes(id - 1)) {
        return; // Locked
      }
      if (id === -2 && progress.completedModuleIds.length < MODULES.length) {
        return; // Locked
      }
    }

    setActiveModuleId(id);
    if (id >= 0) {
      setProgress(prev => {
        const newViewed = prev.viewedModuleIds.includes(id) 
          ? prev.viewedModuleIds 
          : [...prev.viewedModuleIds, id];
        return {
          ...prev,
          viewedModuleIds: newViewed,
          lastActiveModuleId: id
        };
      });
    }
  };

  const handleUpdateAssessmentStats = (stats: AssessmentStats) => {
    setProgress(prev => ({
      ...prev,
      assessmentStats: stats
    }));
  };

  const handleUpdateQuizScore = (moduleId: number, score: number) => {
    const isPassed = score >= 4;
    setProgress((prev) => {
      const newCompleted = isPassed && !prev.completedModuleIds.includes(moduleId)
        ? [...prev.completedModuleIds, moduleId]
        : prev.completedModuleIds;
      
      return {
        ...prev,
        completedModuleIds: newCompleted,
        quizScores: {
          ...prev.quizScores,
          [moduleId]: score,
        },
      };
    });
  };

  const toggleDarkMode = () => {
    setProgress(prev => ({ ...prev, isDarkMode: !prev.isDarkMode }));
  };

  const handleLogin = (email: string, role: string) => {
    setProgress(prev => ({
      ...prev,
      userProfile: {
        email,
        role: role as 'admin'|'learner'
      }
    }));
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
      
      // Clear ProgressDashboard local state so a new user doesn't inherit it
      localStorage.removeItem("recruiterName");
      localStorage.removeItem("startDate");
      localStorage.removeItem("modules");
      localStorage.removeItem("currentModule");
      localStorage.removeItem("activityLog");
      localStorage.removeItem(APP_STORAGE_KEY);
      
      setProgress({
        userProfile: null,
        viewedModuleIds: [0], 
        completedModuleIds: [], 
        quizScores: {}, 
        isDarkMode: false,
        lastActiveModuleId: -4,
        assessmentStats: {
          bestScore: null,
          attempts: 0,
          passed: false,
          certificateId: null,
          certificateDate: null,
          certificateName: null
        }
      });
      setActiveModuleId(-4);
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  if (isAuthChecking) {
    return <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>;
  }

  if (!progress.userProfile) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div id="app-root" className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#dee4f6] to-[#e6ecf8] dark:from-[#0b0f19] dark:to-[#111724] p-2 sm:p-4 lg:p-6 font-sans text-slate-800 dark:text-slate-200 selection:bg-blue-100 dark:selection:bg-blue-900/30">
      {storageError && (
        <div className="fixed top-0 inset-x-0 bg-amber-500 text-white text-center py-2 text-sm font-bold z-[100] no-print">
          Please enable cookies/localStorage to save your progress.
        </div>
      )}

      <div className="flex w-full max-w-[1600px] h-[95vh] bg-[#fafbff] dark:bg-[#0f172a] rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(174,187,230,0.5)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden relative border-[8px] border-white/60 dark:border-slate-800/50 backdrop-blur-md transition-all">
        <Sidebar 
          activeModuleId={activeModuleId} 
          onSelectModule={handleSelectModule} 
          completedModuleIds={progress.completedModuleIds}
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          role={progress.userProfile.role}
          onLogout={handleLogout}
        />
        
        <main id="main-content" className="flex-1 flex flex-col min-w-0 transition-all duration-300 bg-transparent relative z-0">
          <Header 
            activeModuleId={activeModuleId}
            viewedCount={progress.viewedModuleIds.length} 
            completedCount={progress.completedModuleIds.length}
            isDarkMode={progress.isDarkMode}
            onToggleDarkMode={toggleDarkMode}
            onMenuToggle={() => setIsMenuOpen(true)}
            onSelectModule={handleSelectModule}
          />
          
          <section id="module-viewport" className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-12 pb-12 pt-4 custom-scrollbar">
            <div className="max-w-[1400px] mx-auto w-full h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModuleId}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="w-full h-full"
              >
            {activeModuleId === -7 ? (
               progress.userProfile?.role === 'admin' ? 
                <AdminDashboard /> : 
                <div className="p-8 text-center text-red-500">Access Denied</div>
            ) : activeModuleId === -6 ? (
              <CheatSheetGenerator 
                completedModuleIds={progress.completedModuleIds} 
                onSelectModule={handleSelectModule}
              />
            ) : activeModuleId === -5 ? (
              <ScenarioPracticeBank 
                completedModuleIds={progress.completedModuleIds} 
                onSelectModule={handleSelectModule}
              />
            ) : activeModuleId === -4 ? (
              <ProgressDashboard 
                completedModuleIds={progress.completedModuleIds} 
                quizScores={progress.quizScores}
                onSelectModule={handleSelectModule} 
                userEmail={progress.userProfile?.email}
              />
            ) : activeModuleId === -3 ? (
              <QuickReference completedModuleIds={progress.completedModuleIds} />
            ) : (
              <ModuleContent 
                moduleId={activeModuleId} 
                onUpdateScore={handleUpdateQuizScore}
                savedScore={progress.quizScores[activeModuleId]}
                onNavigateNext={() => handleSelectModule(activeModuleId + 1)}
                assessmentStats={progress.assessmentStats}
                onUpdateAssessmentStats={handleUpdateAssessmentStats}
              />
            )}
              </motion.div>
            </AnimatePresence>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
