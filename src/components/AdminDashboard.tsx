import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs, query, setDoc, doc } from 'firebase/firestore';
import { UserProfile, UserProgress } from '../types';
import { Users, BookOpen, Award, CheckCircle, TrendingUp, AlertCircle, BarChart3, Clock, Loader2, UserPlus, Mail } from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { firebaseConfig } from '../lib/firebase';

interface CombinedData {
  profile: UserProfile;
  progress: UserProgress;
}

export function AdminDashboard() {
  const [usersInfo, setUsersInfo] = useState<CombinedData[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteStatus, setInviteStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [inviteMessage, setInviteMessage] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef);
      const querySnapshot = await getDocs(q);
      
      const data: CombinedData[] = [];
      querySnapshot.forEach((docSnap) => {
        const docData = docSnap.data();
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

  const handleInviteUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;

    setInviteStatus('loading');
    setInviteMessage('');

    try {
      // Create secondary Firebase app to avoid signing out the admin
      const secondaryApp = initializeApp(firebaseConfig, 'SecondaryAppForInvite');
      const secondaryAuth = getAuth(secondaryApp);

      // Generate a secure random password for the initial creation
      const tempPassword = Math.random().toString(36).slice(-12) + Math.random().toString(36).slice(-12) + "A1!";

      try {
        const userCredential = await createUserWithEmailAndPassword(secondaryAuth, inviteEmail, tempPassword);
        const newUser = userCredential.user;

        // Initialize the new user's document in Firestore
        await setDoc(doc(db, 'users', newUser.uid), {
          email: inviteEmail,
          role: 'learner',
          viewedModuleIds: [0],
          completedModuleIds: [],
          quizScores: {},
          isDarkMode: false,
          lastActiveModuleId: -4,
          createdAt: new Date().toISOString()
        });
      } catch (createErr: any) {
        if (createErr.code === 'auth/email-already-in-use') {
          // Send the password reset email so the employee can set their own password and log in
          await sendPasswordResetEmail(secondaryAuth, inviteEmail);
          await secondaryAuth.signOut();
          
          setInviteStatus('success');
          setInviteMessage(`Account already exists for ${inviteEmail}. A setup email has been re-sent to their inbox!`);
          setInviteEmail('');
          fetchUsers();
          return;
        } else {
          throw createErr;
        }
      }

      // Send the password reset email so the employee can set their own password and log in
      await sendPasswordResetEmail(secondaryAuth, inviteEmail);

      // Sign out of the secondary app and clean up
      await secondaryAuth.signOut();
      
      setInviteStatus('success');
      setInviteMessage(`Account created for ${inviteEmail}. An automated setup email has been sent to their inbox!`);
      setInviteEmail('');
      
      // Refresh the user list
      fetchUsers();
    } catch (err: any) {
      console.error('Failed to invite user', err);
      setInviteStatus('error');
      setInviteMessage(err.message || 'Failed to create user account.');
    }
  };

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

      {/* Invite Team Member Section */}
      <div className="bg-white dark:bg-[#1e293b] rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden p-6">
        <h3 className="text-xl font-bold flex items-center mb-4 text-slate-900 dark:text-white">
          <UserPlus className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
          Invite Team Member
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          Create an account for a new recruiter to give them access to the training platform.
        </p>

        <form onSubmit={handleInviteUser} className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="recruiter@synergyscout.in"
              required
              className="w-full px-4 py-2 bg-slate-50 dark:bg-[#0f172a] border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:text-white"
            />
          </div>
          <button
            type="submit"
            disabled={inviteStatus === 'loading' || !inviteEmail}
            className="w-full sm:w-auto px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed h-[42px]"
          >
            {inviteStatus === 'loading' ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              'Create Account & Send Invite'
            )}
          </button>
        </form>
        
        {inviteMessage && (
          <div className={`mt-4 p-3 rounded-lg text-sm font-medium flex items-start ${inviteStatus === 'success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800' : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-800'}`}>
            {inviteStatus === 'success' ? (
              <CheckCircle className="w-5 h-5 mr-2 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 mr-2 shrink-0" />
            )}
            {inviteMessage}
          </div>
        )}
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
