import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs, query } from 'firebase/firestore';
import { UserProfile, UserProgress } from '../types';
import { Users, BookOpen, Award, CheckCircle, TrendingUp, AlertCircle, BarChart3, Clock, Loader2 } from 'lucide-react';

interface CombinedData {
  profile: UserProfile;
  progress: UserProgress;
}

export function AdminDashboard() {
  const [usersInfo, setUsersInfo] = useState<CombinedData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersRef = collection(db, 'users');
        const q = query(usersRef);
        const querySnapshot = await getDocs(q);
        
        const data: CombinedData[] = [];
        querySnapshot.forEach((doc) => {
          const docData = doc.data();
          const pData = docData as any;
          data.push({
            profile: {
              email: pData.email || 'unknown',
              role: pData.role || 'learner',
            },
            progress: {
              viewedModuleIds: pData.viewedModuleIds || [0],
              completedModuleIds: pData.completedModuleIds || [],
              quizScores: pData.quizScores || {},
              assessmentStats: pData.assessmentStats || { bestScore: null, attempts: 0, passed: false, certificateId: null, certificateDate: null, certificateName: null },
              isDarkMode: pData.isDarkMode || false,
              lastActiveModuleId: pData.lastActiveModuleId ?? -4,
              userProfile: null,
            }
          });
        });
        setUsersInfo(data);
      } catch (err) {
        console.error('Failed to fetch users', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-500">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4" />
        <p className="font-semibold text-lg">Loading organizational insights...</p>
      </div>
    );
  }

  const learners = usersInfo.filter(u => u.profile.role !== 'admin');
  const totalLearners = learners.length;
  const totalCompletedModules = learners.reduce((acc, curr) => acc + curr.progress.completedModuleIds.length, 0);
  const totalCertificates = learners.filter(l => l.progress.unlockedBadges?.includes('Certified Recruiter')).length;
  const avgCompletionRate = totalLearners > 0 ? (totalCompletedModules / (totalLearners * 8)) * 100 : 0; // Assuming 8 modules

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            Organizational Overview
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Track and manage your recruiting team's training progress.
          </p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg px-4 py-2 border shadow-sm border-slate-200 dark:border-slate-700 flex items-center">
          <Clock className="w-4 h-4 mr-2 text-slate-400" />
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Live Data</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center">
          <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mr-4">
            <Users className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">Active Recruiters</p>
            <h3 className="text-3xl font-black text-slate-800 dark:text-white">{totalLearners}</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center">
          <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mr-4">
            <BookOpen className="w-7 h-7 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">Modules Cleared</p>
            <h3 className="text-3xl font-black text-slate-800 dark:text-white">{totalCompletedModules}</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center">
          <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center mr-4">
            <CheckCircle className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">Completion Avg</p>
            <h3 className="text-3xl font-black text-slate-800 dark:text-white">{avgCompletionRate.toFixed(1)}%</h3>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center">
          <div className="w-14 h-14 bg-amber-50 dark:bg-amber-900/30 rounded-xl flex items-center justify-center mr-4">
            <Award className="w-7 h-7 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-1">Certifications</p>
            <h3 className="text-3xl font-black text-slate-800 dark:text-white">{totalCertificates}</h3>
          </div>
        </div>
      </div>

      {/* Recruiter Progress Table */}
      <div className="bg-white dark:bg-[#1e293b] rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
          <h3 className="text-xl font-bold flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
            Recruiter Training Performance
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-[#0f172a]/50 text-slate-600 dark:text-slate-400 text-sm font-bold uppercase tracking-wider">
                <th className="p-4 border-b dark:border-slate-700">Email Address</th>
                <th className="p-4 border-b dark:border-slate-700">Modules Completed</th>
                <th className="p-4 border-b dark:border-slate-700">Assessment Score</th>
                <th className="p-4 border-b dark:border-slate-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50 text-sm font-medium">
              {learners.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-500">
                    No learners have registered yet. Provide them with access to Synergy Scout.
                  </td>
                </tr>
              ) : (
                learners.map((learner, idx) => {
                  const completed = learner.progress.completedModuleIds.length;
                  const finalAssessment = learner.progress.assessmentStats?.score || 0;
                  const totalAssessment = learner.progress.assessmentStats?.totalQuestions || 0;
                  const perc = totalAssessment > 0 ? (finalAssessment / totalAssessment) * 100 : 0;
                  const isCertified = learner.progress.unlockedBadges?.includes('Certified Recruiter');

                  return (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="p-4 font-semibold text-slate-800 dark:text-slate-200">{learner.profile.email}</td>
                      <td className="p-4">
                        <div className="flex items-center">
                          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 max-w-[120px] mr-3">
                            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${(completed / 8) * 100}%` }}></div>
                          </div>
                          <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{completed}/8</span>
                        </div>
                      </td>
                      <td className="p-4">
                        {totalAssessment > 0 ? (
                          <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${perc >= 80 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'}`}>
                            {perc}% ({finalAssessment}/{totalAssessment})
                          </span>
                        ) : (
                          <span className="text-slate-400 italic">Not taken</span>
                        )}
                      </td>
                      <td className="p-4 flex items-center gap-2">
                        {isCertified ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md text-xs font-bold ring-1 ring-inset ring-emerald-600/20">
                            <CheckCircle className="w-3.5 h-3.5" /> Certified
                          </span>
                        ) : completed > 0 ? (
                          <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-md text-xs font-bold ring-1 ring-inset ring-blue-600/20">
                            <TrendingUp className="w-3.5 h-3.5" /> In Progress
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-500 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded-md text-xs font-bold ring-1 ring-inset ring-slate-500/20">
                            <AlertCircle className="w-3.5 h-3.5" /> Not Started
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
