import React, { useState } from 'react';
import { LogIn, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { auth, db } from '../lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface LoginProps {
  onLogin: (email: string, role: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    
    if (!cleanEmail) {
      setError('Please enter your email address.');
      return;
    }

    if (!cleanEmail.endsWith('@synergyscout.in') && cleanEmail !== 'admin@synergyscout.in' && cleanEmail !== 'mr.naveenksharma@gmail.com') {
      setError('Access restricted to authorized @synergyscout.in personnel only.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    // Success animation and login
    setError('');
    setIsAnimating(true);
    
    try {
      let currentAuthUser;
      if (isRegistering) {
        const userCred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
        currentAuthUser = userCred.user;
        
        // initialize firebase user document
        const isAdmin = cleanEmail === 'admin@synergyscout.in' || cleanEmail === 'mr.naveenksharma@gmail.com' || cleanEmail === 'naveen@synergyscout.in';
        const role = isAdmin ? 'admin' : 'learner';
        await setDoc(doc(db, 'users', currentAuthUser.uid), {
          email: cleanEmail,
          role: role,
          createdAt: new Date().toISOString(),
          viewedModuleIds: [0],
          completedModuleIds: [],
          quizScores: {},
        });
      } else {
        const userCred = await signInWithEmailAndPassword(auth, cleanEmail, password);
        currentAuthUser = userCred.user;
      }
      
      const userDoc = await getDoc(doc(db, 'users', currentAuthUser.uid));
      const userData = userDoc.data();
      const isAdminFallback = cleanEmail === 'admin@synergyscout.in' || cleanEmail === 'mr.naveenksharma@gmail.com' || cleanEmail === 'naveen@synergyscout.in';
      const role = userData?.role || (isAdminFallback ? 'admin' : 'learner');
      
      onLogin(cleanEmail, role);

    } catch (err: any) {
      setError(err.message || 'Authentication failed. Make sure your credentials are correct.');
      setIsAnimating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0] dark:from-[#0f172a] dark:to-[#1e293b] flex flex-col justify-center py-12 sm:px-6 lg:px-8 selection:bg-blue-100 dark:selection:bg-blue-900/30">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6">
            <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center transform rotate-6 border-4 border-[#f8fafc] dark:border-[#0f172a] transition-all">
              <span className="text-2xl font-black tracking-tighter">SS</span>
            </div>
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          Synergy Scout
        </h2>
        <p className="mt-2 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          Recruiter Training & Enablement Platform
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="bg-white dark:bg-slate-800 py-8 px-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-none sm:rounded-[2rem] sm:px-10 border border-slate-100 dark:border-slate-700/50">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-900 dark:text-slate-300">
                Work Email
              </label>
              <div className="mt-2 relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="name@synergyscout.in"
                  className={`block w-full appearance-none rounded-xl border px-4 py-3 placeholder-slate-400 focus:outline-none focus:ring-2 sm:text-sm font-medium transition-colors bg-slate-50 dark:bg-slate-900/50 ${
                    error 
                      ? 'border-red-300 text-red-900 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/50 dark:text-red-400' 
                      : 'border-slate-300 text-slate-900 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-600 dark:text-white'
                  }`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-slate-900 dark:text-slate-300">
                Password
              </label>
              <div className="mt-2 relative">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="••••••••"
                  className={`block w-full appearance-none rounded-xl border px-4 py-3 placeholder-slate-400 focus:outline-none focus:ring-2 sm:text-sm font-medium transition-colors bg-slate-50 dark:bg-slate-900/50 border-slate-300 text-slate-900 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-600 dark:text-white`}
                />
              </div>
              
              {error && (
                <div className="mt-4 flex items-center text-sm text-red-600 dark:text-red-400 font-medium">
                  <ShieldAlert className="w-4 h-4 mr-1.5 shrink-0" />
                  {error}
                </div>
              )}
            </div>

            <div>
              <button
                type="submit"
                disabled={isAnimating}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 dark:focus:ring-blue-600 transition-all active:scale-[0.98] disabled:opacity-80 disabled:cursor-not-allowed mb-3"
              >
                {isAnimating ? (
                  <span className="flex items-center">
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Authenticating...
                  </span>
                ) : (
                  <span className="flex items-center">
                    {isRegistering ? 'Create Account' : 'Sign In to Dashboard'}
                    <LogIn className="w-4 h-4 ml-2" />
                  </span>
                )}
              </button>
              
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setIsRegistering(!isRegistering)}
                  className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors"
                >
                  {isRegistering ? 'Already have an account? Sign in' : 'Need an account? Register'}
                </button>
              </div>
            </div>
          </form>
          
          <div className="mt-6 border-t border-slate-100 dark:border-slate-700 pt-6">
            <p className="text-xs text-center text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              By logging in, you agree to the internal policies of Synergy Scout. Unauthorized access is strictly prohibited.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
